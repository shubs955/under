import "server-only";
import { SEED_CROWD_SIZE, SEED_MODEL_VERSION } from "@/game/seed";
import { prepareDay, RunError } from "@/lib/run/service";
import { supabaseRunStore } from "@/lib/run/store";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { rescoreDay, type DayGuess } from "./rescore";

/** Reads and corrections for the admin page. Every change is logged in admin_actions. */

const PAGE = 1000;
async function all<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
) {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    out.push(...(data ?? []));
    if (!data || data.length < PAGE) return out;
  }
}

type GuessRow = {
  id: string;
  run_id: string;
  question_id: string;
  value: number | null;
  busted: boolean | null;
  points: number | null;
  points_exact: number | null;
};

async function dayGuesses(day: number) {
  const db = supabaseAdmin();
  const runs = await all<{ id: string; finished_at: string | null }>((a, b) =>
    db
      .from("runs")
      .select("id, finished_at")
      .eq("day_number", day)
      .eq("mode", "daily")
      .order("id")
      .range(a, b),
  );
  const ids = runs.map((r) => r.id);
  const guesses: GuessRow[] = [];
  for (let i = 0; i < ids.length; i += 200) {
    const chunk = ids.slice(i, i + 200);
    guesses.push(
      ...(await all<GuessRow>((a, b) =>
        db
          .from("guesses")
          .select("id, run_id, question_id, value, busted, points, points_exact")
          .in("run_id", chunk)
          .not("locked_at", "is", null)
          .order("id")
          .range(a, b),
      )),
    );
  }
  return { runs, guesses };
}

export async function dayOverview(day: number) {
  const db = supabaseAdmin();
  const store = supabaseRunStore();
  const questions = await store.questionsFor(day);
  const { runs, guesses } = await dayGuesses(day);
  const finished = runs.filter((r) => r.finished_at);
  const stats = questions.map((q) => {
    const on = guesses.filter((g) => g.question_id === q.id);
    return {
      id: q.id,
      text: q.text,
      short: q.short,
      unit: q.unit,
      answer: q.answer,
      voided: !!q.voided,
      locked: on.length,
      busts: on.filter((g) => g.busted).length,
      avgPoints: on.length ? Math.round(on.reduce((a, g) => a + (g.points ?? 0), 0) / on.length) : null,
    };
  });
  const top = await db
    .from("runs")
    .select("id, points, rank, player_id, players (initials)")
    .eq("day_number", day)
    .eq("mode", "daily")
    .not("finished_at", "is", null)
    .order("points_exact", { ascending: false })
    .limit(25);
  if (top.error) throw new Error(top.error.message);
  const log = await db
    .from("admin_actions")
    .select("at, action, payload")
    .order("at", { ascending: false })
    .limit(20);
  if (log.error) throw new Error(log.error.message);
  return {
    day,
    questions: stats,
    runs: runs.length,
    finished: finished.length,
    players: (top.data ?? []).map((r) => {
      const p = Array.isArray(r.players) ? r.players[0] : r.players;
      return {
        runId: r.id,
        playerId: r.player_id,
        initials: p?.initials ?? null,
        points: r.points,
        rank: r.rank,
      };
    }),
    log: log.data ?? [],
  };
}

/** Recomputes one question's scores for a day and writes everything in one transaction. */
async function rescore(day: number, questionId: string, action: string, payload: Record<string, unknown>) {
  const db = supabaseAdmin();
  const store = supabaseRunStore();
  await prepareDay(store, day).catch(() => false); // bots must exist to be rescored
  const questions = await store.questionsFor(day);
  if (!questions.some((q) => q.id === questionId))
    throw new RunError("bad_request", `${questionId} isn't on day ${day}.`);
  const { runs, guesses } = await dayGuesses(day);
  const dg: DayGuess[] = guesses.map((g) => ({
    id: g.id,
    runId: g.run_id,
    questionId: g.question_id,
    value: g.value,
    points: g.points ?? 0,
    exact: g.points_exact ?? 0,
  }));
  const r = rescoreDay(
    questions,
    questionId,
    dg,
    runs.map((x) => ({ id: x.id, finished: !!x.finished_at })),
    SEED_CROWD_SIZE,
  );
  const seeds = await db.from("seed_crowds").upsert(
    {
      question_id: questionId,
      model_version: SEED_MODEL_VERSION,
      size: r.seeds.length,
      sorted_values: Array.from(r.seeds),
    },
    { onConflict: "question_id,model_version" },
  );
  if (seeds.error) throw new Error(seeds.error.message);
  const res = await db.rpc("admin_apply_rescore", {
    p_day: day,
    p_guesses: r.guesses,
    p_runs: r.runs,
    p_bots: r.bots,
    p_actor: "admin",
    p_action: action,
    p_payload: { day, questionId, ...payload, guesses: r.guesses.length, runs: r.runs.length },
  });
  if (res.error) throw new Error(res.error.message);
  return { guesses: r.guesses.length, runs: r.runs.length };
}

export async function fixAnswer(day: number, questionId: string, answer: number) {
  const db = supabaseAdmin();
  const before = await db.from("questions").select("answer").eq("id", questionId).single();
  if (before.error) throw new RunError("not_found", `No question ${questionId}.`);
  const upd = await db.from("questions").update({ answer }).eq("id", questionId);
  if (upd.error) throw new Error(upd.error.message);
  return rescore(day, questionId, "fix_answer", { from: before.data.answer, to: answer });
}

export async function setVoided(day: number, questionId: string, voided: boolean) {
  const db = supabaseAdmin();
  const upd = await db
    .from("day_questions")
    .update({ voided })
    .eq("day_number", day)
    .eq("question_id", questionId);
  if (upd.error) throw new Error(upd.error.message);
  return rescore(day, questionId, voided ? "void" : "unvoid", {});
}

export async function clearInitials(playerId: string, block: boolean) {
  const db = supabaseAdmin();
  const p = await db.from("players").select("initials").eq("id", playerId).single();
  if (p.error) throw new RunError("not_found", "No such player.");
  const initials = p.data.initials;
  if (block && initials) {
    const b = await db.from("initials_blocklist").upsert({ initials }, { onConflict: "initials" });
    if (b.error) throw new Error(b.error.message);
  }
  const u = await db.from("players").update({ initials: null }).eq("id", playerId);
  if (u.error) throw new Error(u.error.message);
  const log = await db
    .from("admin_actions")
    .insert({ actor: "admin", action: "clear_initials", payload: { playerId, initials, blocked: block } });
  if (log.error) throw new Error(log.error.message);
  return { initials, blocked: block };
}
