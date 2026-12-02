import "server-only";
import {
  GHOST_COUNT,
  GRACE_MS,
  QUESTION_SECONDS,
  SLOTS,
  type BoardRow,
  type GuessResponse,
  type Leaderboard,
  type PublicResult,
  type PublicQuestion,
  type Round,
  type ShowResponse,
  type StateResponse,
  type Summary,
} from "@/game/contract";
import { botDay, botInitials } from "@/game/bots";
import { dayNumber, nextRollover } from "@/game/day";
import { offBy } from "@/game/format";
import { crowdHill } from "@/game/hill";
import { difficultySpread, isLinear, type QuestionFacts } from "@/game/question";
import { countAtMost, countBelow, isBust, questionPoints } from "@/game/score";
import { crowdSample, SEED_CROWD_SIZE, SEED_MODEL_VERSION, seedCrowd, seedValues } from "@/game/seed";

/**
 * Today's run, server-authoritative: one run per player per day, questions
 * shown in order with a server deadline, each guess scored once at lock-in
 * against the seed crowd plus every real guess locked so far, and the day
 * scored and ranked once at the finish.
 *
 * No HTTP or Supabase here, so it runs against a fake store in tests.
 */

export interface StoredQuestion extends QuestionFacts {
  text: string;
  short: string | null;
  topic: string;
  /** Voided by an admin: scores 0 for everyone. */
  voided?: boolean;
}

export interface RunRow {
  id: string;
  finished: boolean;
  points: number | null;
  pointsExact: number | null;
  rank?: number | null;
}

export interface PlayerRow {
  initials: string | null;
  streak: number;
  bestStreak: number;
  lastPlayedDay: number | null;
}

export interface BoardEntry {
  initials: string | null;
  points: number;
  exact: number;
  runId?: string;
}

export interface GuessRow {
  id: string;
  slot: number;
  questionId: string;
  shownAt: number;
  deadline: number;
  locked: boolean;
  value: number | null;
  busted: boolean | null;
  beat: number | null;
  crowdSize: number | null;
  points: number | null;
  pointsExact: number | null;
}

export interface RunStore {
  questionFor(day: number, slot: number): Promise<StoredQuestion | null>;
  questionsFor(day: number): Promise<StoredQuestion[]>; // in slot order
  ensurePlayer(id: string): Promise<void>;
  /** Today's run, created if missing. */
  run(playerId: string, day: number, create: boolean): Promise<RunRow | null>;
  guesses(runId: string): Promise<GuessRow[]>;
  /** Inserts the shown question; returns the existing row if this slot was already shown. */
  showGuess(
    runId: string,
    slot: number,
    questionId: string,
    shownAt: number,
    deadline: number,
  ): Promise<GuessRow>;
  /** Locks a guess; false if it was already locked (a retry or a double tap). */
  lockGuess(
    guessId: string,
    lock: {
      value: number | null;
      busted: boolean;
      beat: number;
      crowdSize: number;
      points: number;
      pointsExact: number;
      at: number;
    },
  ): Promise<boolean>;
  /** Other players' locked guesses on a question: how many, how many went over, how many safe below `value`. */
  realCrowd(
    questionId: string,
    runId: string,
    value: number | null,
    answer: number,
  ): Promise<{ size: number; busts: number; below: number }>;
  dayPrepared(day: number): Promise<boolean>;
  blockedInitials(): Promise<Set<string>>;
  saveDay(
    day: number,
    seeds: { questionId: string; sorted: Float64Array }[],
    bots: { index: number; initials: string; points: number; pointsExact: number }[],
  ): Promise<void>;
  /** How many of today's field (bots, and other finished players) scored above `exact`, and the field size. */
  standing(day: number, runId: string, exact: number): Promise<{ above: number; field: number }>;
  finishRun(
    runId: string,
    f: { points: number; pointsExact: number; rank: number; percentile: number; field: number; at: number },
  ): Promise<void>;
  player(id: string): Promise<PlayerRow | null>;
  updatePlayer(id: string, p: Partial<PlayerRow>): Promise<void>;
  /** Highest day totals, bots and finished players kept apart (the service merges them). */
  topBots(day: number, n: number): Promise<BoardEntry[]>;
  topPlayers(day: number, n: number): Promise<BoardEntry[]>;
  /** A run by id with its player, for share links. */
  runById(runId: string): Promise<(RunRow & { playerId: string; day: number }) | null>;

  // One-call versions of each play step (database functions). Optional: the
  // service falls back to the calls above, which the test store provides.
  context?(playerId: string, day: number, rate?: RateKeys): Promise<PlayContext>;
  showFast?(
    playerId: string,
    day: number,
    slot: number,
    questionId: string,
    shownAt: number,
    deadline: number,
    create: boolean,
  ): Promise<{ run: RunRow | null; guesses: GuessRow[] }>;
  lockFast?(
    guessId: string,
    runId: string,
    q: StoredQuestion,
    value: number | null,
    seedBeat: number,
    seedSize: number,
    now: number,
  ): Promise<GuessRow[]>;
  finishFast?(
    runId: string,
    playerId: string,
    day: number,
    points: number,
    pointsExact: number,
    now: number,
  ): Promise<{ above: number; field: number; run: RunRow; player: PlayerRow | null } | null>;
  board?(
    day: number,
    playerId: string | null,
    n: number,
    rate?: RateKeys,
  ): Promise<{
    limited: boolean;
    bots: BoardEntry[];
    players: BoardEntry[];
    run: RunRow | null;
    player: PlayerRow | null;
  }>;
}

/** Rate-limit keys for one request, checked inside the same database call. */
export interface RateKeys {
  keys: string[];
  maxes: number[];
}

export interface PlayContext {
  limited: boolean;
  questions: StoredQuestion[];
  prepared: boolean;
  run: RunRow | null;
  guesses: GuessRow[];
}

const limited = () => new RunError("rate_limited", "Slow down a little and try again in a minute.");

/** The day's questions, this player's run and guesses: one call when the store can. */
async function contextFor(store: RunStore, playerId: string, day: number, rate?: RateKeys) {
  const ctx: PlayContext = store.context
    ? await store.context(playerId, day, rate)
    : await (async () => {
        const [questions, run, prepared] = await Promise.all([
          store.questionsFor(day),
          store.run(playerId, day, false),
          store.dayPrepared(day),
        ]);
        return { limited: false, questions, prepared, run, guesses: run ? await store.guesses(run.id) : [] };
      })();
  if (ctx.limited) throw limited();
  if (ctx.questions.length !== SLOTS) throw new RunError("not_found", `Day ${day} isn't scheduled.`);
  return { ...ctx, byId: new Map(ctx.questions.map((q) => [q.id, q])) };
}

/** The blocklist trigger refused these initials. */
export class BlockedInitials extends Error {}

export class RunError extends Error {
  constructor(
    public code: "bad_request" | "not_found" | "conflict" | "rate_limited" | "unavailable",
    message: string,
  ) {
    super(message);
  }
}

export const publicQ = (q: StoredQuestion): PublicQuestion => ({
  id: q.id,
  text: q.text,
  short: q.short,
  topic: q.topic,
  unit: q.unit,
  scale: q.scale,
  difficulty: q.difficulty,
});

// Seed crowds are deterministic, so each server keeps the few it has used.
const crowds = new Map<string, Float64Array>();
export function crowdFor(q: QuestionFacts) {
  const k = `${q.id}|${q.answer}|${SEED_MODEL_VERSION}`; // an answer fix means new seeds
  let c = crowds.get(k);
  if (!c) {
    c = seedCrowd(q, SEED_CROWD_SIZE);
    if (crowds.size > 50) crowds.clear();
    crowds.set(k, c);
  }
  return c;
}

/** How wide the reveal should frame the answer, in the answer's unit. */
export function revealSpan(q: QuestionFacts): number {
  if (isLinear(q))
    return Math.max(1, (q.spread ?? Math.abs(q.answer) * 0.1) * difficultySpread(q.difficulty) * 1.5);
  return Math.abs(q.answer) * 0.25;
}

function roundOf(g: GuessRow, q: StoredQuestion): Round {
  return {
    slot: g.slot,
    question: publicQ(q),
    value: g.value,
    answer: q.answer,
    busted: g.busted ?? true,
    points: g.points ?? 0,
    offBy: offBy(g.value, q.answer, q),
  };
}

function showOf(day: number, g: GuessRow, q: StoredQuestion, now: number): ShowResponse {
  return { day, slot: g.slot, slots: SLOTS, question: publicQ(q), deadline: g.deadline, serverNow: now };
}

/** Scores and locks one guess, then returns the run's guesses. Busts and timeouts (value null) score 0. */
async function lock(
  store: RunStore,
  runId: string,
  g: GuessRow,
  q: StoredQuestion,
  value: number | null,
  now: number,
): Promise<GuessRow[]> {
  const seeds = crowdFor(q);
  if (store.lockFast) {
    // Seed players beaten, from the in-memory crowd; the database counts real players.
    const seedBeat = isBust(value, q.answer)
      ? 0
      : seeds.length - countAtMost(seeds, q.answer) + countBelow(seeds, value as number);
    return store.lockFast(g.id, runId, q, value, seedBeat, seeds.length, now);
  }
  const real = await store.realCrowd(q.id, runId, value, q.answer);
  const busted = isBust(value, q.answer);
  const seedSafe = countAtMost(seeds, q.answer);
  const crowdSize = seeds.length + real.size;
  const beat = busted
    ? 0
    : seeds.length - seedSafe + countBelow(seeds, value as number) + real.busts + real.below;
  const pts = q.voided ? { shown: 0, exact: 0 } : questionPoints({ busted, beat, crowdSize });
  await store.lockGuess(g.id, {
    value,
    busted,
    beat,
    crowdSize,
    points: pts.shown,
    pointsExact: pts.exact,
    at: now,
  });
  return store.guesses(runId);
}

/** Locks any shown question whose time ran out, as no guess. Returns the run's guesses. */
async function expireOpen(
  store: RunStore,
  runId: string,
  gs: GuessRow[],
  qs: Map<string, StoredQuestion>,
  now: number,
): Promise<GuessRow[]> {
  for (const g of gs) {
    if (!g.locked && now > g.deadline + GRACE_MS)
      gs = await lock(store, runId, g, qs.get(g.questionId)!, null, now);
  }
  return gs;
}

async function dayQuestions(store: RunStore, day: number) {
  const list = await store.questionsFor(day);
  if (list.length !== SLOTS) throw new RunError("not_found", `Day ${day} isn't scheduled.`);
  return { list, byId: new Map(list.map((q) => [q.id, q])) };
}

export async function state(
  store: RunStore,
  playerId: string,
  now: number,
  rate?: RateKeys,
): Promise<StateResponse> {
  const day = dayNumber(new Date(now));
  const ctx = await contextFor(store, playerId, day, rate);
  const run = ctx.run;
  if (!run)
    return {
      day,
      slots: SLOTS,
      total: 0,
      rounds: [],
      open: null,
      nextSlot: 1,
      finished: null,
      serverNow: now,
    };
  const gs = await expireOpen(store, run.id, ctx.guesses, ctx.byId, now);
  const locked = gs.filter((g) => g.locked).sort((a, b) => a.slot - b.slot);
  const open = gs.find((g) => !g.locked) ?? null;
  const rounds = locked.map((g) => roundOf(g, ctx.byId.get(g.questionId)!));
  const total = rounds.reduce((a, r) => a + r.points, 0);
  const finished = run.finished ? await finishOrReport(store, day, run, locked, rounds, now, playerId) : null;
  return {
    day,
    slots: SLOTS,
    total,
    rounds,
    open: open ? showOf(day, open, ctx.byId.get(open.questionId)!, now) : null,
    nextSlot: open ? null : locked.length < SLOTS ? locked.length + 1 : null,
    finished,
    serverNow: now,
  };
}

export async function show(
  store: RunStore,
  playerId: string,
  slot: number,
  now: number,
  rate?: RateKeys,
): Promise<ShowResponse> {
  const day = dayNumber(new Date(now));
  const ctx = await contextFor(store, playerId, day, rate);
  const q = ctx.questions[slot - 1];
  if (!q) throw new RunError("not_found", `No question scheduled for day ${day}, slot ${slot}.`);
  let run = ctx.run;
  // Only question 1 starts a run, so only then does the player row need to exist.
  if (!run && slot !== 1) throw new RunError("conflict", "Question 1 comes next.");
  if (run?.finished) throw new RunError("conflict", "You've already played today.");
  const gs = run ? await expireOpen(store, run.id, ctx.guesses, ctx.byId, now) : [];
  const existing = gs.find((g) => g.slot === slot);
  if (existing && !existing.locked) return showOf(day, existing, q, now); // a reload: same deadline
  if (existing) throw new RunError("conflict", "That question is already answered.");
  const expected = gs.filter((g) => g.locked).length + 1;
  if (slot !== expected) throw new RunError("conflict", `Question ${expected} comes next.`);
  const deadline = now + QUESTION_SECONDS * 1000;
  let g: GuessRow | undefined;
  if (store.showFast) {
    const r = await store.showFast(playerId, day, slot, q.id, now, deadline, !run);
    if (!r.run) throw new RunError("unavailable", "Couldn't start today's run. Try again.");
    g = r.guesses.find((x) => x.slot === slot);
  } else {
    if (!run) {
      await store.ensurePlayer(playerId);
      run = (await store.run(playerId, day, true))!;
    }
    g = await store.showGuess(run.id, slot, q.id, now, deadline);
  }
  if (!g) throw new RunError("unavailable", "Couldn't show that question. Try again.");
  return showOf(day, g, q, now);
}

export async function guess(
  store: RunStore,
  playerId: string,
  slot: number,
  value: number | null,
  now: number,
  rate?: RateKeys,
): Promise<GuessResponse> {
  const day = dayNumber(new Date(now));
  const ctx = await contextFor(store, playerId, day, rate);
  const run = ctx.run;
  if (!run) throw new RunError("not_found", "There's no run today to guess in.");
  let g = ctx.guesses.find((x) => x.slot === slot);
  if (!g) throw new RunError("conflict", "That question hasn't been shown yet.");
  const q = ctx.byId.get(g.questionId)!;
  if (value !== null && !isLinear(q) && value <= 0)
    throw new RunError("bad_request", "Guesses must be above zero.");

  let late = false;
  let all = ctx.guesses;
  if (!g.locked) {
    late = value !== null && now > g.deadline + GRACE_MS;
    // The lock returns what was stored (a parallel retry may have won) and every other guess, for the total.
    all = await lock(store, run.id, g, q, late ? null : value, now);
  }
  const locked = all.filter((x) => x.locked);
  g = locked.find((x) => x.slot === slot);
  if (!g?.locked) throw new RunError("unavailable", "Couldn't lock that guess. Try again.");

  // Everything below comes from the stored row, so a retry gets the same answer.
  const seeds = crowdFor(q);
  const total = locked.reduce((a, x) => a + (x.points ?? 0), 0);
  const span = revealSpan(q);
  return {
    slot,
    answer: q.answer,
    value: g.value,
    busted: g.busted ?? true,
    beat: g.beat ?? 0,
    crowdSize: g.crowdSize ?? seeds.length,
    safeCount: countAtMost(seeds, q.answer),
    rank: g.busted ? null : 1 + countAtMost(seeds, q.answer) - countAtMost(seeds, g.value ?? q.answer),
    offBy: offBy(g.value, q.answer, q),
    points: g.points ?? 0,
    pointsExact: Math.round((g.pointsExact ?? 0) * 1000) / 1000,
    total,
    late,
    hill: crowdHill(seeds, q.answer, g.value, q.scale, span),
    ghosts: crowdSample(seeds, GHOST_COUNT),
    span,
  };
}

/** Seeds and house bots for a day. Idempotent; run nightly and on demand. */
export async function prepareDay(store: RunStore, day: number): Promise<boolean> {
  if (await store.dayPrepared(day)) return false;
  const { list } = await dayQuestions(store, day);
  const values = list.map((q) => seedValues(q, SEED_CROWD_SIZE));
  const bd = botDay(
    list.flatMap((q, k) => (q.voided ? [] : [{ values: values[k]!, answer: q.answer }])),
    SEED_CROWD_SIZE,
  );
  const blocked = await store.blockedInitials();
  const bots = Array.from(bd.points, (points, index) => ({
    index,
    initials: botInitials(day, index, blocked),
    points,
    pointsExact: bd.exact[index]!,
  }));
  await store.saveDay(
    day,
    list.map((q, k) => ({ questionId: q.id, sorted: Float64Array.from(values[k]!).sort() })),
    bots,
  );
  return true;
}

function summaryFrom(
  day: number,
  run: RunRow,
  rounds: Round[],
  standing: { above: number; field: number },
  p: PlayerRow | null,
  now: number,
): Summary {
  const others = Math.max(1, standing.field - 1);
  return {
    runId: run.id,
    day,
    total: run.points ?? 0,
    beatPct: Math.max(0, Math.min(100, Math.floor((100 * (others - standing.above)) / others))),
    rank: run.rank ?? standing.above + 1,
    rounds,
    nextDayAt: nextRollover(new Date(now)).getTime(),
    streak: p?.streak ?? 0,
    bestStreak: p?.bestStreak ?? 0,
    initials: p?.initials ?? null,
  };
}

/** Finishes the run if it isn't yet (placing it and counting the streak), and reports the summary. */
async function finishOrReport(
  store: RunStore,
  day: number,
  run: RunRow,
  locked: GuessRow[],
  rounds: Round[],
  now: number,
  playerId: string,
): Promise<Summary> {
  const points = locked.reduce((a, g) => a + (g.points ?? 0), 0);
  const pointsExact = locked.reduce((a, g) => a + (g.pointsExact ?? 0), 0);
  if (store.finishFast) {
    const r = await store.finishFast(run.id, playerId, day, points, pointsExact, now);
    if (!r) throw new RunError("not_found", "There's no run today to finish.");
    return summaryFrom(day, r.run, rounds, r, r.player, now);
  }
  if (run.finished) {
    const [st, p] = await Promise.all([
      store.standing(day, run.id, run.pointsExact ?? 0),
      store.player(playerId),
    ]);
    return summaryFrom(day, run, rounds, st, p, now);
  }
  const st = await store.standing(day, run.id, pointsExact);
  const others = Math.max(1, st.field - 1);
  const percentile = Math.round((10000 * (others - st.above)) / others) / 100;
  await store.finishRun(run.id, {
    points,
    pointsExact,
    rank: st.above + 1,
    percentile,
    field: st.field,
    at: now,
  });
  await recordStreak(store, playerId, day);
  return summaryFrom(
    day,
    { ...run, finished: true, points, pointsExact, rank: st.above + 1 },
    rounds,
    st,
    await store.player(playerId),
    now,
  );
}

export async function finish(
  store: RunStore,
  playerId: string,
  now: number,
  rate?: RateKeys,
): Promise<Summary> {
  const day = dayNumber(new Date(now));
  const ctx = await contextFor(store, playerId, day, rate);
  const run = ctx.run;
  if (!run) throw new RunError("not_found", "There's no run today to finish.");
  const gs = await expireOpen(store, run.id, ctx.guesses, ctx.byId, now);
  const locked = gs.filter((g) => g.locked).sort((a, b) => a.slot - b.slot);
  if (locked.length < SLOTS) throw new RunError("conflict", "Finish all five questions first.");
  const rounds = locked.map((g) => roundOf(g, ctx.byId.get(g.questionId)!));
  if (!run.finished && !ctx.prepared) await prepareDay(store, day);
  return finishOrReport(store, day, run, locked, rounds, now, playerId);
}

/** A streak counts days finished in a row. Idempotent for a given day. */
async function recordStreak(store: RunStore, playerId: string, day: number) {
  const p = await store.player(playerId);
  if (!p || p.lastPlayedDay === day) return;
  const streak = p.lastPlayedDay === day - 1 ? p.streak + 1 : 1;
  await store.updatePlayer(playerId, {
    streak,
    bestStreak: Math.max(p.bestStreak, streak),
    lastPlayedDay: day,
  });
}

export async function setInitials(
  store: RunStore,
  playerId: string,
  initials: string,
): Promise<{ initials: string }> {
  const p = await store.player(playerId);
  if (!p) throw new RunError("conflict", "Play today's game first.");
  try {
    await store.updatePlayer(playerId, { initials });
  } catch (e) {
    if (e instanceof BlockedInitials)
      throw new RunError("bad_request", "Those initials aren't allowed. Try another three.");
    throw e;
  }
  return { initials };
}

/** Today's top of the board, bots and players together, plus the player's own row. */
export async function leaderboard(
  store: RunStore,
  playerId: string | null,
  now: number,
  n = 10,
  rate?: RateKeys,
): Promise<Leaderboard> {
  const day = dayNumber(new Date(now));
  let bots: BoardEntry[], players: BoardEntry[], run: RunRow | null, player: PlayerRow | null | undefined;
  if (store.board) {
    const b = await store.board(day, playerId, n, rate);
    if (b.limited) throw limited();
    ({ bots, players, run, player } = b);
  } else {
    [bots, players] = await Promise.all([store.topBots(day, n), store.topPlayers(day, n)]);
    run = playerId ? await store.run(playerId, day, false) : null;
  }
  const mine = run?.finished ? run.id : null;
  const merged = [...bots, ...players].sort((a, b) => b.exact - a.exact).slice(0, n);
  let rank = 0,
    prev = Infinity;
  const top: BoardRow[] = merged.map((e, i) => {
    if (e.exact < prev) rank = i + 1; // equal exact totals share a place
    prev = e.exact;
    return { rank, initials: e.initials ?? "???", points: e.points, you: !!mine && e.runId === mine };
  });
  let you: BoardRow | null = null;
  if (mine && run && !top.some((r) => r.you)) {
    const p = player === undefined ? await store.player(playerId!) : player;
    you = { rank: run.rank ?? 0, initials: p?.initials ?? "YOU", points: run.points ?? 0, you: true };
  }
  return { day, top, you };
}

/** A shared result: totals and squares only, never answers or guesses. */
export async function publicResult(store: RunStore, runId: string): Promise<PublicResult | null> {
  if (!/^[0-9a-f-]{36}$/.test(runId)) return null;
  const run = await store.runById(runId);
  if (!run?.finished) return null;
  const [gs, p, st] = await Promise.all([
    store.guesses(run.id),
    store.player(run.playerId),
    store.standing(run.day, run.id, run.pointsExact ?? 0),
  ]);
  const others = Math.max(1, st.field - 1);
  return {
    day: run.day,
    total: run.points ?? 0,
    beatPct: Math.max(0, Math.min(100, Math.floor((100 * (others - st.above)) / others))),
    initials: p?.initials ?? null,
    streak: p?.streak ?? 0,
    rounds: gs.filter((g) => g.locked).map((g) => ({ points: g.points ?? 0, busted: g.busted ?? true })),
  };
}
