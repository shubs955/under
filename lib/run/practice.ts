import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { GHOST_COUNT, QUESTION_SECONDS, type GuessResponse, type ShowResponse } from "@/game/contract";
import { dayNumber } from "@/game/day";
import { offBy } from "@/game/format";
import { crowdHill } from "@/game/hill";
import { isLinear } from "@/game/question";
import { countAtMost, countBelow, isBust, questionPoints } from "@/game/score";
import { crowdSample } from "@/game/seed";
import { crowdFor, publicQ, revealSpan, RunError } from "./service";
import { supabasePracticeStore } from "./store";

/**
 * TEMPORARY: a private endless test mode for the owner. Gated by a key whose
 * SHA-256 is below; writes nothing, so it never touches runs, the crowd or
 * the board. Delete this file, its routes and app/practice before launch.
 */
const KEY_SHA256 = "ff2c228461e54fcc7fbab81fd846f20c8ac387d968fde712b36fcd3f03289ffb";
const FAR_AHEAD = 300; // draw from days at least this far out

export function practiceAllowed(req: Request): boolean {
  const key = req.headers.get("x-practice-key") ?? "";
  const a = createHash("sha256").update(key).digest();
  return timingSafeEqual(a, Buffer.from(KEY_SHA256, "hex"));
}

export const PracticeShow = z.object({
  slot: z.number().int().min(1).max(10000),
  seen: z.array(z.string().max(64)).max(500).default([]),
});
export const PracticeGuess = z.object({
  slot: z.number().int().min(1).max(10000),
  questionId: z.string().max(64),
  value: z.number().finite().nullable(),
  total: z.number().int().min(0).max(1_000_000),
});

export async function practiceShow(slot: number, seen: string[], now: number): Promise<ShowResponse> {
  const store = supabasePracticeStore();
  const q = await store.randomQuestion(dayNumber(new Date(now)) + FAR_AHEAD, new Set(seen));
  if (!q) throw new RunError("not_found", "Out of practice questions.");
  return {
    day: 0,
    slot,
    slots: 0,
    question: publicQ(q),
    deadline: now + QUESTION_SECONDS * 1000,
    serverNow: now,
  };
}

export async function practiceGuess(input: z.infer<typeof PracticeGuess>): Promise<GuessResponse> {
  const q = await supabasePracticeStore().question(input.questionId);
  if (!q) throw new RunError("not_found", "That question doesn't exist.");
  const value = input.value;
  if (value !== null && !isLinear(q) && value <= 0)
    throw new RunError("bad_request", "Guesses must be above zero.");
  const seeds = crowdFor(q);
  const busted = isBust(value, q.answer);
  const safe = countAtMost(seeds, q.answer);
  const beat = busted ? 0 : seeds.length - safe + countBelow(seeds, value as number);
  const pts = questionPoints({ busted, beat, crowdSize: seeds.length });
  const span = revealSpan(q);
  return {
    slot: input.slot,
    answer: q.answer,
    value,
    busted,
    beat,
    crowdSize: seeds.length,
    safeCount: safe,
    rank: busted ? null : 1 + safe - countAtMost(seeds, value ?? q.answer),
    offBy: offBy(value, q.answer, q),
    points: pts.shown,
    pointsExact: Math.round(pts.exact * 1000) / 1000,
    total: input.total + pts.shown,
    late: false,
    hill: crowdHill(seeds, q.answer, value, q.scale, span),
    ghosts: crowdSample(seeds, GHOST_COUNT),
    span,
  };
}
