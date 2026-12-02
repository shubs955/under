import "server-only";
import { SEED_MODEL_VERSION } from "@/game/seed";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  BlockedInitials,
  type GuessRow,
  type PlayerRow,
  type RunRow,
  type RunStore,
  type StoredQuestion,
} from "./service";

const Q_COLUMNS = "id, topic, difficulty, question, short, unit, answer, scale, spread";
const G_COLUMNS =
  "id, slot, question_id, shown_at, deadline, locked_at, value, busted, beat_count, crowd_size, points, points_exact";

type QRow = {
  id: string;
  topic: string;
  difficulty: number;
  question: string;
  short: string | null;
  unit: string | null;
  answer: number;
  scale: string;
  spread: number | null;
};
type GRow = {
  id: string;
  slot: number;
  question_id: string;
  shown_at: string;
  deadline: string;
  locked_at: string | null;
  value: number | null;
  busted: boolean | null;
  beat_count: number | null;
  crowd_size: number | null;
  points: number | null;
  points_exact: number | null;
};

const toQ = (r: QRow): StoredQuestion => ({
  id: r.id,
  topic: r.topic,
  difficulty: r.difficulty,
  text: r.question,
  short: r.short,
  unit: r.unit,
  answer: r.answer,
  scale: r.scale === "linear" ? "linear" : "log",
  spread: r.spread,
});
const toG = (r: GRow): GuessRow => ({
  id: r.id,
  slot: r.slot,
  questionId: r.question_id,
  shownAt: Date.parse(r.shown_at),
  deadline: Date.parse(r.deadline),
  locked: r.locked_at !== null,
  value: r.value,
  busted: r.busted,
  beat: r.beat_count,
  crowdSize: r.crowd_size,
  points: r.points,
  pointsExact: r.points_exact,
});

type RunJson = {
  id: string;
  finished_at: string | null;
  points: number | null;
  points_exact: number | null;
  rank: number | null;
};
type PlayerJson = {
  initials: string | null;
  streak: number;
  best_streak: number;
  last_played_day: number | null;
};
const toRun = (r: RunJson | null): RunRow | null =>
  r
    ? {
        id: r.id,
        finished: r.finished_at !== null,
        points: r.points,
        pointsExact: r.points_exact,
        rank: r.rank,
      }
    : null;
const toPlayer = (p: PlayerJson | null): PlayerRow | null =>
  p
    ? { initials: p.initials, streak: p.streak, bestStreak: p.best_streak, lastPlayedDay: p.last_played_day }
    : null;

const TIMEOUT = 5000;
const iso = (ms: number) => new Date(ms).toISOString();

function must<T>(res: { data: T; error: { message: string; code?: string } | null }): T {
  if (res.error) throw Object.assign(new Error(res.error.message), { code: res.error.code });
  return res.data;
}

/**
 * The run store on Supabase, with the server key. Clients never touch these
 * tables directly; row-level security keeps them out.
 */
export function supabaseRunStore(): RunStore {
  const db = supabaseAdmin();
  const t = () => AbortSignal.timeout(TIMEOUT);

  return {
    async questionFor(day, slot) {
      const r = must(
        await db
          .from("day_questions")
          .select(`question_id, voided, questions (${Q_COLUMNS})`)
          .eq("day_number", day)
          .eq("slot", slot)
          .abortSignal(t())
          .maybeSingle(),
      ) as { voided: boolean; questions: QRow | QRow[] | null } | null;
      const q = Array.isArray(r?.questions) ? r?.questions[0] : r?.questions;
      return q ? { ...toQ(q), voided: r!.voided } : null;
    },

    async questionsFor(day) {
      const rows = must(
        await db
          .from("day_questions")
          .select(`slot, voided, questions (${Q_COLUMNS})`)
          .eq("day_number", day)
          .order("slot")
          .abortSignal(t()),
      ) as { slot: number; voided: boolean; questions: QRow | QRow[] }[];
      return rows.map((r) => ({
        ...toQ(Array.isArray(r.questions) ? r.questions[0]! : r.questions),
        voided: r.voided,
      }));
    },

    async ensurePlayer(id) {
      must(
        await db
          .from("players")
          .upsert({ id }, { onConflict: "id", ignoreDuplicates: true })
          .abortSignal(t()),
      );
    },

    async run(playerId, day, create) {
      const find = async () =>
        must(
          await db
            .from("runs")
            .select("id, finished_at, points, points_exact, rank")
            .eq("player_id", playerId)
            .eq("day_number", day)
            .eq("mode", "daily")
            .abortSignal(t())
            .maybeSingle(),
        ) as {
          id: string;
          finished_at: string | null;
          points: number | null;
          points_exact: number | null;
          rank: number | null;
        } | null;
      let r = await find();
      if (!r && create) {
        const res = await db
          .from("runs")
          .insert({ player_id: playerId, day_number: day, mode: "daily" })
          .abortSignal(t());
        if (res.error && res.error.code !== "23505") must(res); // 23505: a parallel request created it
        r = await find();
      }
      return r
        ? {
            id: r.id,
            finished: r.finished_at !== null,
            points: r.points,
            pointsExact: r.points_exact,
            rank: r.rank,
          }
        : null;
    },

    async guesses(runId) {
      const rows = must(
        await db.from("guesses").select(G_COLUMNS).eq("run_id", runId).order("slot").abortSignal(t()),
      ) as GRow[];
      return rows.map(toG);
    },

    async showGuess(runId, slot, questionId, shownAt, deadline) {
      const res = await db
        .from("guesses")
        .insert({
          run_id: runId,
          slot,
          question_id: questionId,
          shown_at: iso(shownAt),
          deadline: iso(deadline),
        })
        .select(G_COLUMNS)
        .abortSignal(t())
        .maybeSingle();
      if (res.error?.code === "23505") {
        const r = must(
          await db
            .from("guesses")
            .select(G_COLUMNS)
            .eq("run_id", runId)
            .eq("slot", slot)
            .abortSignal(t())
            .single(),
        ) as GRow;
        return toG(r);
      }
      return toG(must(res) as GRow);
    },

    async lockGuess(id, l) {
      const res = await db
        .from("guesses")
        .update({
          locked_at: iso(l.at),
          value: l.value,
          busted: l.busted,
          beat_count: l.beat,
          crowd_size: l.crowdSize,
          points: l.points,
          points_exact: l.pointsExact,
        })
        .eq("id", id)
        .is("locked_at", null)
        .select("id")
        .abortSignal(t());
      if (res.error?.code === "23514") return false; // locked by a parallel request
      return (must(res) as unknown[]).length === 1;
    },

    async realCrowd(questionId, runId, value, answer) {
      const r = must(
        await db
          .rpc("real_crowd", {
            p_question: questionId,
            p_run: runId,
            p_value: value as number, // null is valid (a timeout); the generated type says otherwise
            p_answer: answer,
          })
          .abortSignal(t())
          .single(),
      ) as { size: number; busts: number; below: number };
      return { size: r.size, busts: r.busts, below: r.below };
    },

    async dayPrepared(day) {
      const r = must(
        await db.from("days").select("prepared_at").eq("day_number", day).abortSignal(t()).maybeSingle(),
      ) as {
        prepared_at: string | null;
      } | null;
      return !!r?.prepared_at;
    },

    async blockedInitials() {
      const rows = must(await db.from("initials_blocklist").select("initials").abortSignal(t())) as {
        initials: string;
      }[];
      return new Set(rows.map((r) => r.initials));
    },

    async saveDay(day, seeds, bots) {
      must(
        await db
          .from("seed_crowds")
          .upsert(
            seeds.map((s) => ({
              question_id: s.questionId,
              model_version: SEED_MODEL_VERSION,
              size: s.sorted.length,
              sorted_values: Array.from(s.sorted),
            })),
            { onConflict: "question_id,model_version", ignoreDuplicates: true },
          )
          .abortSignal(AbortSignal.timeout(20_000)),
      );
      for (let i = 0; i < bots.length; i += 4000) {
        must(
          await db
            .from("bot_runs")
            .upsert(
              bots.slice(i, i + 4000).map((b) => ({
                day_number: day,
                bot_index: b.index,
                initials: b.initials,
                points: b.points,
                points_exact: b.pointsExact,
              })),
              { onConflict: "day_number,bot_index", ignoreDuplicates: true },
            )
            .abortSignal(AbortSignal.timeout(20_000)),
        );
      }
      must(
        await db
          .from("days")
          .update({ prepared_at: new Date().toISOString(), seed_model_version: SEED_MODEL_VERSION })
          .eq("day_number", day)
          .abortSignal(t()),
      );
    },

    async standing(day, runId, exact) {
      const count = async (q: PromiseLike<{ count: number | null; error: { message: string } | null }>) => {
        const r = await q;
        if (r.error) throw new Error(r.error.message);
        return r.count ?? 0;
      };
      const [botsAbove, bots, realAbove, real] = await Promise.all([
        count(
          db
            .from("bot_runs")
            .select("*", { count: "exact", head: true })
            .eq("day_number", day)
            .gt("points_exact", exact),
        ),
        count(db.from("bot_runs").select("*", { count: "exact", head: true }).eq("day_number", day)),
        count(
          db
            .from("runs")
            .select("*", { count: "exact", head: true })
            .eq("day_number", day)
            .eq("mode", "daily")
            .not("finished_at", "is", null)
            .neq("id", runId)
            .gt("points_exact", exact),
        ),
        count(
          db
            .from("runs")
            .select("*", { count: "exact", head: true })
            .eq("day_number", day)
            .eq("mode", "daily")
            .not("finished_at", "is", null)
            .neq("id", runId),
        ),
      ]);
      return { above: botsAbove + realAbove, field: bots + real + 1 };
    },

    async finishRun(runId, f) {
      must(
        await db
          .from("runs")
          .update({
            finished_at: iso(f.at),
            points: f.points,
            points_exact: f.pointsExact,
            rank: f.rank,
            percentile: f.percentile,
            crowd_size: f.field,
          })
          .eq("id", runId)
          .is("finished_at", null)
          .abortSignal(t()),
      );
    },

    async player(id) {
      const r = must(
        await db
          .from("players")
          .select("initials, streak, best_streak, last_played_day")
          .eq("id", id)
          .abortSignal(t())
          .maybeSingle(),
      );
      return r
        ? {
            initials: r.initials,
            streak: r.streak,
            bestStreak: r.best_streak,
            lastPlayedDay: r.last_played_day,
          }
        : null;
    },

    async updatePlayer(id, p) {
      const row: {
        initials?: string | null;
        streak?: number;
        best_streak?: number;
        last_played_day?: number | null;
      } = {};
      if (p.initials !== undefined) row.initials = p.initials;
      if (p.streak !== undefined) row.streak = p.streak;
      if (p.bestStreak !== undefined) row.best_streak = p.bestStreak;
      if (p.lastPlayedDay !== undefined) row.last_played_day = p.lastPlayedDay;
      const res = await db.from("players").update(row).eq("id", id).abortSignal(t());
      if (res.error?.code === "23514" && p.initials !== undefined)
        throw new BlockedInitials(res.error.message);
      must(res);
    },

    async topBots(day, n) {
      const rows = must(
        await db
          .from("bot_runs")
          .select("initials, points, points_exact")
          .eq("day_number", day)
          .order("points_exact", { ascending: false })
          .limit(n)
          .abortSignal(t()),
      );
      return (rows ?? []).map((r) => ({ initials: r.initials, points: r.points, exact: r.points_exact }));
    },

    async topPlayers(day, n) {
      const rows = must(
        await db
          .from("runs")
          .select("id, points, points_exact, players (initials)")
          .eq("day_number", day)
          .eq("mode", "daily")
          .not("finished_at", "is", null)
          .order("points_exact", { ascending: false })
          .limit(n)
          .abortSignal(t()),
      ) as {
        id: string;
        points: number | null;
        points_exact: number | null;
        players: { initials: string | null } | { initials: string | null }[] | null;
      }[];
      return rows.map((r) => {
        const pl = Array.isArray(r.players) ? r.players[0] : r.players;
        return {
          initials: pl?.initials ?? null,
          points: r.points ?? 0,
          exact: r.points_exact ?? 0,
          runId: r.id,
        };
      });
    },

    async runById(runId) {
      const r = must(
        await db
          .from("runs")
          .select("id, player_id, day_number, finished_at, points, points_exact, rank")
          .eq("id", runId)
          .abortSignal(t())
          .maybeSingle(),
      );
      return r
        ? {
            id: r.id,
            playerId: r.player_id,
            day: r.day_number,
            finished: r.finished_at !== null,
            points: r.points,
            pointsExact: r.points_exact,
            rank: r.rank,
          }
        : null;
    },

    // ----- One call per play step (supabase/migrations/*_play_rpcs.sql) -----

    async context(playerId, day, rate) {
      const r = must(
        await db
          .rpc("play_context", {
            p_player: playerId,
            p_day: day,
            p_keys: rate?.keys ?? [],
            p_maxes: rate?.maxes ?? [],
          })
          .abortSignal(t()),
      ) as unknown as {
        limited: boolean;
        questions?: (QRow & { slot: number; voided: boolean })[];
        prepared?: boolean;
        run?: RunJson | null;
        guesses?: GRow[];
      };
      if (r.limited) return { limited: true, questions: [], prepared: false, run: null, guesses: [] };
      return {
        limited: false,
        questions: (r.questions ?? []).map((q) => ({ ...toQ(q), voided: q.voided })),
        prepared: !!r.prepared,
        run: toRun(r.run ?? null),
        guesses: (r.guesses ?? []).map(toG),
      };
    },

    async showFast(playerId, day, slot, questionId, shownAt, deadline, create) {
      const r = must(
        await db
          .rpc("play_show", {
            p_player: playerId,
            p_day: day,
            p_slot: slot,
            p_question: questionId,
            p_shown: iso(shownAt),
            p_deadline: iso(deadline),
            p_create: create,
          })
          .abortSignal(t()),
      ) as unknown as { run: RunJson | null; guesses?: GRow[] };
      return { run: toRun(r.run), guesses: (r.guesses ?? []).map(toG) };
    },

    async lockFast(guessId, runId, q, value, seedBeat, seedSize, now) {
      const r = must(
        await db
          .rpc("play_lock", {
            p_guess: guessId,
            p_run: runId,
            p_question: q.id,
            p_value: value as number, // null is valid (a timeout); the generated type says otherwise
            p_answer: q.answer,
            p_seed_beat: seedBeat,
            p_seed_size: seedSize,
            p_voided: !!q.voided,
            p_now: iso(now),
          })
          .abortSignal(t()),
      ) as unknown as GRow[];
      return r.map(toG);
    },

    async finishFast(runId, playerId, day, points, pointsExact, now) {
      const r = must(
        await db
          .rpc("play_finish", {
            p_run: runId,
            p_player: playerId,
            p_day: day,
            p_points: points,
            p_exact: pointsExact,
            p_now: iso(now),
          })
          .abortSignal(t()),
      ) as unknown as { above: number; field: number; run: RunJson; player: PlayerJson | null } | null;
      if (!r) return null;
      return { above: r.above, field: r.field, run: toRun(r.run)!, player: toPlayer(r.player) };
    },

    async board(day, playerId, n, rate) {
      const r = must(
        await db
          .rpc("play_board", {
            p_day: day,
            p_player: playerId as string, // null is valid (no session)
            p_n: n,
            p_keys: rate?.keys ?? [],
            p_maxes: rate?.maxes ?? [],
          })
          .abortSignal(t()),
      ) as unknown as {
        limited: boolean;
        bots?: { initials: string | null; points: number; exact: number }[];
        players?: { run_id: string; initials: string | null; points: number | null; exact: number | null }[];
        run?: RunJson | null;
        player?: PlayerJson | null;
      };
      return {
        limited: r.limited,
        bots: (r.bots ?? []).map((b) => ({ initials: b.initials, points: b.points, exact: b.exact })),
        players: (r.players ?? []).map((p) => ({
          initials: p.initials,
          points: p.points ?? 0,
          exact: p.exact ?? 0,
          runId: p.run_id,
        })),
        run: toRun(r.run ?? null),
        player: toPlayer(r.player ?? null),
      };
    },
  };
}

/**
 * Test-only questions for the private endless mode: drawn from days far in
 * the future so testing spoils as little as possible. Reads only.
 */
export function supabasePracticeStore() {
  const db = supabaseAdmin();
  const t = () => AbortSignal.timeout(TIMEOUT);
  return {
    async randomQuestion(minDay: number, exclude: Set<string>): Promise<StoredQuestion | null> {
      const res = await db
        .from("day_questions")
        .select("question_id", { count: "exact", head: true })
        .gte("day_number", minDay)
        .abortSignal(t());
      must(res);
      const count = res.count;
      if (!count) return null;
      for (let tries = 0; tries < 6; tries++) {
        const at = Math.floor(Math.random() * count);
        const rows = must(
          await db
            .from("day_questions")
            .select(`question_id, questions (${Q_COLUMNS})`)
            .gte("day_number", minDay)
            .order("question_id")
            .range(at, at)
            .abortSignal(t()),
        ) as { questions: QRow | QRow[] | null }[];
        const r = rows[0]?.questions;
        const q = Array.isArray(r) ? r[0] : r;
        if (q && !exclude.has(q.id)) return toQ(q);
      }
      return null;
    },
    async question(id: string): Promise<StoredQuestion | null> {
      const r = must(
        await db.from("questions").select(Q_COLUMNS).eq("id", id).abortSignal(t()).maybeSingle(),
      ) as QRow | null;
      return r ? toQ(r) : null;
    },
  };
}
