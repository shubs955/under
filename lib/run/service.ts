import "server-only";
import {
  GHOST_COUNT,
  GRACE_MS,
  QUESTION_SECONDS,
  SLOTS,
  type GuessResponse,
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
}

export interface RunRow {
  id: string;
  finished: boolean;
  points: number | null;
  pointsExact: number | null;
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
}

export class RunError extends Error {
  constructor(
    public code: "bad_request" | "not_found" | "conflict" | "unavailable",
    message: string,
  ) {
    super(message);
  }
}

const publicQ = (q: StoredQuestion): PublicQuestion => ({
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
function crowdFor(q: QuestionFacts) {
  const k = `${q.id}|${SEED_MODEL_VERSION}`;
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

/** Scores and locks one guess. Busts and timeouts (value null) score 0. */
async function lock(
  store: RunStore,
  runId: string,
  g: GuessRow,
  q: StoredQuestion,
  value: number | null,
  now: number,
) {
  const seeds = crowdFor(q);
  const real = await store.realCrowd(q.id, runId, value, q.answer);
  const busted = isBust(value, q.answer);
  const seedSafe = countAtMost(seeds, q.answer);
  const crowdSize = seeds.length + real.size;
  const beat = busted
    ? 0
    : seeds.length - seedSafe + countBelow(seeds, value as number) + real.busts + real.below;
  const pts = questionPoints({ busted, beat, crowdSize });
  const ok = await store.lockGuess(g.id, {
    value,
    busted,
    beat,
    crowdSize,
    points: pts.shown,
    pointsExact: pts.exact,
    at: now,
  });
  return { ok, busted, beat, crowdSize, seeds, seedSafe, real, pts };
}

/** Locks any shown question whose time ran out, as no guess. */
async function expireOpen(
  store: RunStore,
  runId: string,
  gs: GuessRow[],
  qs: Map<string, StoredQuestion>,
  now: number,
) {
  let changed = false;
  for (const g of gs) {
    if (!g.locked && now > g.deadline + GRACE_MS) {
      await lock(store, runId, g, qs.get(g.questionId)!, null, now);
      changed = true;
    }
  }
  return changed;
}

async function dayQuestions(store: RunStore, day: number) {
  const list = await store.questionsFor(day);
  if (list.length !== SLOTS) throw new RunError("not_found", `Day ${day} isn't scheduled.`);
  return { list, byId: new Map(list.map((q) => [q.id, q])) };
}

export async function state(store: RunStore, playerId: string, now: number): Promise<StateResponse> {
  const day = dayNumber(new Date(now));
  const run = await store.run(playerId, day, false);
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
  const { byId } = await dayQuestions(store, day);
  let gs = await store.guesses(run.id);
  if (await expireOpen(store, run.id, gs, byId, now)) gs = await store.guesses(run.id);
  const locked = gs.filter((g) => g.locked).sort((a, b) => a.slot - b.slot);
  const open = gs.find((g) => !g.locked) ?? null;
  const rounds = locked.map((g) => roundOf(g, byId.get(g.questionId)!));
  const total = rounds.reduce((a, r) => a + r.points, 0);
  const finished = run.finished ? await summaryOf(store, day, run, rounds, now) : null;
  return {
    day,
    slots: SLOTS,
    total,
    rounds,
    open: open ? showOf(day, open, byId.get(open.questionId)!, now) : null,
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
): Promise<ShowResponse> {
  const day = dayNumber(new Date(now));
  const q = await store.questionFor(day, slot);
  if (!q) throw new RunError("not_found", `No question scheduled for day ${day}, slot ${slot}.`);
  await store.ensurePlayer(playerId);
  const run = (await store.run(playerId, day, true))!;
  if (run.finished) throw new RunError("conflict", "You've already played today.");
  const { byId } = await dayQuestions(store, day);
  let gs = await store.guesses(run.id);
  if (await expireOpen(store, run.id, gs, byId, now)) gs = await store.guesses(run.id);
  const existing = gs.find((g) => g.slot === slot);
  if (existing && !existing.locked) return showOf(day, existing, q, now); // a reload: same deadline
  if (existing) throw new RunError("conflict", "That question is already answered.");
  const expected = gs.filter((g) => g.locked).length + 1;
  if (slot !== expected) throw new RunError("conflict", `Question ${expected} comes next.`);
  const g = await store.showGuess(run.id, slot, q.id, now, now + QUESTION_SECONDS * 1000);
  return showOf(day, g, q, now);
}

export async function guess(
  store: RunStore,
  playerId: string,
  slot: number,
  value: number | null,
  now: number,
): Promise<GuessResponse> {
  const day = dayNumber(new Date(now));
  const run = await store.run(playerId, day, false);
  if (!run) throw new RunError("not_found", "There's no run today to guess in.");
  const { byId } = await dayQuestions(store, day);
  const find = async () => (await store.guesses(run.id)).find((g) => g.slot === slot);
  let g = await find();
  if (!g) throw new RunError("conflict", "That question hasn't been shown yet.");
  const q = byId.get(g.questionId)!;
  if (value !== null && !isLinear(q) && value <= 0)
    throw new RunError("bad_request", "Guesses must be above zero.");

  let late = false;
  if (!g.locked) {
    late = value !== null && now > g.deadline + GRACE_MS;
    await lock(store, run.id, g, q, late ? null : value, now);
    g = await find(); // read back what was stored (a parallel retry may have won)
  }
  if (!g?.locked) throw new RunError("unavailable", "Couldn't lock that guess. Try again.");

  // Everything below comes from the stored row, so a retry gets the same answer.
  const seeds = crowdFor(q);
  const all = (await store.guesses(run.id)).filter((x) => x.locked);
  const total = all.reduce((a, x) => a + (x.points ?? 0), 0);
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
  const bd = botDay(list.map((q, k) => ({ values: values[k]!, answer: q.answer })));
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

async function summaryOf(
  store: RunStore,
  day: number,
  run: RunRow,
  rounds: Round[],
  now: number,
): Promise<Summary> {
  const { above, field } = await store.standing(day, run.id, run.pointsExact ?? 0);
  const others = Math.max(1, field - 1);
  return {
    day,
    total: run.points ?? 0,
    beatPct: Math.max(0, Math.min(100, Math.floor((100 * (others - above)) / others))),
    rounds,
    nextDayAt: nextRollover(new Date(now)).getTime(),
  };
}

export async function finish(store: RunStore, playerId: string, now: number): Promise<Summary> {
  const day = dayNumber(new Date(now));
  const run = await store.run(playerId, day, false);
  if (!run) throw new RunError("not_found", "There's no run today to finish.");
  const { byId } = await dayQuestions(store, day);
  let gs = await store.guesses(run.id);
  if (await expireOpen(store, run.id, gs, byId, now)) gs = await store.guesses(run.id);
  const locked = gs.filter((g) => g.locked).sort((a, b) => a.slot - b.slot);
  if (locked.length < SLOTS) throw new RunError("conflict", "Finish all five questions first.");
  const rounds = locked.map((g) => roundOf(g, byId.get(g.questionId)!));
  if (run.finished) return summaryOf(store, day, run, rounds, now);

  await prepareDay(store, day);
  const points = locked.reduce((a, g) => a + (g.points ?? 0), 0);
  const pointsExact = locked.reduce((a, g) => a + (g.pointsExact ?? 0), 0);
  const { above, field } = await store.standing(day, run.id, pointsExact);
  const others = Math.max(1, field - 1);
  const percentile = Math.round((10000 * (others - above)) / others) / 100;
  await store.finishRun(run.id, { points, pointsExact, rank: above + 1, percentile, field, at: now });
  return summaryOf(store, day, { ...run, finished: true, points, pointsExact }, rounds, now);
}
