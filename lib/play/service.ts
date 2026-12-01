import "server-only";
import {
  GHOST_COUNT,
  GRACE_MS,
  QUESTION_SECONDS,
  type GuessResponse,
  type ShowResponse,
} from "@/game/contract";
import { dayNumber } from "@/game/day";
import { offBy } from "@/game/format";
import { difficultySpread, isLinear, type QuestionFacts } from "@/game/question";
import { questionPoints, scoreGuess } from "@/game/score";
import { crowdHill } from "@/game/hill";
import { crowdSample, SEED_CROWD_SIZE, SEED_MODEL_VERSION, seedCrowd } from "@/game/seed";
import { readTicket, signTicket } from "./token";

/**
 * The play flow, free of HTTP and of Supabase so it can be tested with a fake
 * store. Routes in app/api/v1/play call these.
 */

export interface StoredQuestion extends QuestionFacts {
  text: string;
  short: string | null;
  topic: string;
}

export interface PlayStore {
  /** The question scheduled for (day, slot), or null. */
  questionFor(day: number, slot: number): Promise<StoredQuestion | null>;
  questionById(id: string): Promise<StoredQuestion | null>;
}

export class PlayError extends Error {
  constructor(
    public code: "bad_request" | "not_found" | "too_late" | "unavailable",
    message: string,
  ) {
    super(message);
  }
}

export const SLOTS = 5;

export async function show(
  store: PlayStore,
  slot: number,
  secret: string,
  now: number = Date.now(),
): Promise<ShowResponse> {
  const day = dayNumber(new Date(now));
  const q = await store.questionFor(day, slot);
  if (!q) throw new PlayError("not_found", `No question scheduled for day ${day}, slot ${slot}.`);
  const deadline = now + QUESTION_SECONDS * 1000;
  return {
    day,
    slot,
    slots: SLOTS,
    question: {
      id: q.id,
      text: q.text,
      short: q.short,
      topic: q.topic,
      unit: q.unit,
      scale: q.scale,
      difficulty: q.difficulty,
    },
    token: signTicket({ day, slot, q: q.id, shown: now, deadline }, secret),
    deadline,
    serverNow: now,
  };
}

// Seed crowds are deterministic, so each server instance can keep the few it
// has used. Phase 3 reads them from seed_crowds instead.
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

export async function guess(
  store: PlayStore,
  token: string,
  value: number | null,
  secret: string,
  now: number = Date.now(),
): Promise<GuessResponse> {
  const t = readTicket(token, secret);
  if (!t) throw new PlayError("bad_request", "That question ticket isn't valid.");
  // A timed-out lock (value null) is always accepted; a real guess must beat the clock.
  if (value !== null && now > t.deadline + GRACE_MS)
    throw new PlayError("too_late", "Time ran out for that question.");
  const q = await store.questionById(t.q);
  if (!q) throw new PlayError("not_found", "That question no longer exists.");
  if (value !== null && !isLinear(q) && value <= 0)
    throw new PlayError("bad_request", "Guesses must be above zero.");

  const crowd = crowdFor(q);
  const s = scoreGuess(crowd, q.answer, value);
  const pts = questionPoints(s);
  const span = revealSpan(q);
  return {
    points: pts.shown,
    pointsExact: Math.round(pts.exact * 1000) / 1000,
    hill: crowdHill(crowd, q.answer, value, q.scale, span),
    answer: q.answer,
    value,
    busted: s.busted,
    beat: s.beat,
    crowdSize: s.crowdSize,
    safeCount: s.safeCount,
    rank: s.rank,
    offBy: offBy(value, q.answer, q),
    ghosts: crowdSample(crowd, GHOST_COUNT),
    span,
  };
}
