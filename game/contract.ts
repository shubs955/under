import { z } from "zod";

/**
 * The run API contract, shared by the browser and the server so the two
 * can't drift apart. Answers appear only for questions already locked.
 */

export const QUESTION_SECONDS = 20;
/** Network grace after the deadline before a guess is refused. */
export const GRACE_MS = 1500;
/** How many crowd guesses the reveal shows as ghosts. */
export const GHOST_COUNT = 140;
export const SLOTS = 5;
export const MAX_DAY_POINTS = 500;

export const PublicQuestion = z.object({
  id: z.string(),
  text: z.string(),
  short: z.string().nullable(),
  topic: z.string(),
  unit: z.string().nullable(),
  scale: z.enum(["log", "linear"]),
  difficulty: z.number().int().min(1).max(5),
});
export type PublicQuestion = z.infer<typeof PublicQuestion>;

/** A locked question, as the summary and a resumed run show it. */
export const Round = z.object({
  slot: z.number().int().min(1).max(5),
  question: PublicQuestion,
  value: z.number().nullable(),
  answer: z.number(),
  busted: z.boolean(),
  points: z.number().int().min(0).max(100),
  offBy: z.string(),
});
export type Round = z.infer<typeof Round>;

export const Summary = z.object({
  /** The run's id, for its share link (/r/<id>). */
  runId: z.string(),
  day: z.number().int(),
  total: z.number().int().min(0).max(MAX_DAY_POINTS),
  /** Share of today's field (house bots and players) with a lower day total, whole percent. */
  beatPct: z.number().int().min(0).max(100),
  /** Place on today's board when the day was scored (bots and players). */
  rank: z.number().int().min(1),
  rounds: z.array(Round),
  /** Epoch ms when the next day's questions open (midnight ET). */
  nextDayAt: z.number(),
  streak: z.number().int().min(0),
  bestStreak: z.number().int().min(0),
  initials: z.string().nullable(),
});
export type Summary = z.infer<typeof Summary>;

export const Initials = z.string().regex(/^[A-Z]{3}$/, "Three letters, A to Z.");
export const InitialsRequest = z.object({ initials: Initials });

export const BoardRow = z.object({
  rank: z.number().int().min(1),
  initials: z.string(),
  points: z.number().int(),
  you: z.boolean(),
});
export type BoardRow = z.infer<typeof BoardRow>;

export const Leaderboard = z.object({
  day: z.number().int(),
  top: z.array(BoardRow),
  /** The player's own row when they're not in the top list. */
  you: BoardRow.nullable(),
});
export type Leaderboard = z.infer<typeof Leaderboard>;

/** What a share link shows: the day's shape, never the answers. */
export const PublicResult = z.object({
  day: z.number().int(),
  total: z.number().int(),
  beatPct: z.number().int(),
  initials: z.string().nullable(),
  streak: z.number().int(),
  rounds: z.array(z.object({ points: z.number().int(), busted: z.boolean() })),
});
export type PublicResult = z.infer<typeof PublicResult>;

export const ShowRequest = z.object({
  slot: z.number().int().min(1).max(5),
  /** Cloudflare Turnstile token; required to start a run once Turnstile is configured. */
  turnstile: z.string().max(2048).optional(),
});
export type ShowRequest = z.infer<typeof ShowRequest>;

export const ShowResponse = z.object({
  day: z.number().int(),
  slot: z.number().int(),
  slots: z.number().int(),
  question: PublicQuestion,
  /** Epoch ms, server clock. */
  deadline: z.number(),
  serverNow: z.number(),
});
export type ShowResponse = z.infer<typeof ShowResponse>;

/** Where today's run stands: what to show when the page loads. */
export const StateResponse = z.object({
  day: z.number().int(),
  slots: z.number().int(),
  total: z.number().int(),
  rounds: z.array(Round),
  /** A question shown and still open (a reload mid-question). */
  open: ShowResponse.nullable(),
  /** The next slot to show, or null when all five are locked. */
  nextSlot: z.number().int().nullable(),
  finished: Summary.nullable(),
  serverNow: z.number(),
});
export type StateResponse = z.infer<typeof StateResponse>;

export const GuessRequest = z.object({
  slot: z.number().int().min(1).max(5),
  /** null = the timer ran out with nothing locked. */
  value: z.number().finite().nullable(),
});
export type GuessRequest = z.infer<typeof GuessRequest>;

export const GuessResponse = z.object({
  slot: z.number().int(),
  answer: z.number(),
  value: z.number().nullable(),
  busted: z.boolean(),
  beat: z.number().int(),
  crowdSize: z.number().int(),
  safeCount: z.number().int(),
  rank: z.number().int().nullable(),
  /** "12% under", "3 years late", "exact". */
  offBy: z.string(),
  /** Points for this question: share of the crowd beaten, 0..100. `points` is what players see. */
  points: z.number().int().min(0).max(100),
  pointsExact: z.number().min(0).max(100),
  /** Running day total after this question. */
  total: z.number().int(),
  /** The guess arrived after the deadline and counted as no guess. */
  late: z.boolean(),
  /** The crowd's shape for the result box (no raw guesses). */
  hill: z.object({
    density: z.array(z.number().min(0).max(1)),
    answerAt: z.number().min(0).max(1),
    youAt: z.number().min(0).max(1).nullable(),
    wentOver: z.number().int().min(0).max(100),
  }),
  /** A sample of the crowd's guesses, for the ghosts. */
  ghosts: z.array(z.number()),
  /** Half-width of the reveal's view around the answer, in the answer's unit. */
  span: z.number().positive(),
});
export type GuessResponse = z.infer<typeof GuessResponse>;

export const ApiError = z.object({
  error: z.enum(["bad_request", "not_found", "conflict", "rate_limited", "unavailable"]),
  message: z.string(),
});
export type ApiError = z.infer<typeof ApiError>;
