import type {
  ApiError,
  GuessRequest,
  GuessResponse,
  Leaderboard,
  ShowResponse,
  StateResponse,
  Summary,
} from "@/game/contract";

/**
 * Browser side of the play API. Types come from the shared contract. The
 * server validates every response against the Zod schemas before sending it,
 * so the browser does a light shape check instead of shipping Zod (about
 * 37 KB on the game screen).
 */

export class PlayApiError extends Error {
  constructor(
    public code: ApiError["error"] | "network",
    message: string,
  ) {
    super(message);
  }
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null;
const isShow = (x: unknown): x is ShowResponse =>
  isObj(x) && typeof x.deadline === "number" && isObj(x.question);
const isGuess = (x: unknown): x is GuessResponse =>
  isObj(x) && typeof x.answer === "number" && Array.isArray(x.ghosts) && typeof x.span === "number";
const isState = (x: unknown): x is StateResponse =>
  isObj(x) && Array.isArray(x.rounds) && typeof x.total === "number";
const isSummary = (x: unknown): x is Summary =>
  isObj(x) && typeof x.total === "number" && Array.isArray(x.rounds);

async function post<T>(
  path: string,
  body: unknown,
  check: (x: unknown) => x is T,
  method = "POST",
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method,
      headers: method === "POST" ? { "Content-Type": "application/json" } : undefined,
      body: method === "POST" ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new PlayApiError("network", "Can't reach the game server. Check your connection.");
  }
  const json: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const e = isObj(json) ? (json as Partial<ApiError>) : null;
    throw new PlayApiError(
      e?.error ?? "unavailable",
      typeof e?.message === "string" ? e.message : "Something went wrong.",
    );
  }
  if (!check(json)) throw new PlayApiError("unavailable", "The game server sent something unexpected.");
  return json;
}

export const getState = () => post("/api/v1/run/state", null, isState, "GET");
export const showQuestion = (slot: number, turnstile?: string) =>
  post("/api/v1/run/show", { slot, turnstile }, isShow);
export const finishDay = () => post("/api/v1/run/finish", {}, isSummary);
export const saveInitials = (initials: string) =>
  post(
    "/api/v1/run/initials",
    { initials },
    (x): x is { initials: string } => isObj(x) && typeof x.initials === "string",
  );
export const getLeaderboard = () =>
  post("/api/v1/leaderboard", null, (x): x is Leaderboard => isObj(x) && Array.isArray(x.top), "GET");

/** Locks a guess, retrying once if the network drops (the server returns the same result). */
export async function lockGuess(req: GuessRequest) {
  try {
    return await post("/api/v1/run/guess", req, isGuess);
  } catch (e) {
    if (e instanceof PlayApiError && e.code === "network") return post("/api/v1/run/guess", req, isGuess);
    throw e;
  }
}

// ----- TEMPORARY private test mode (see lib/run/practice.ts) -----
const practiceHeaders = (key: string) => ({ "Content-Type": "application/json", "x-practice-key": key });
async function practicePost<T>(path: string, key: string, body: unknown, check: (x: unknown) => x is T) {
  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: practiceHeaders(key),
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new PlayApiError("network", "Can't reach the game server. Check your connection.");
  }
  const json: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const e = isObj(json) ? (json as Partial<ApiError>) : null;
    throw new PlayApiError(
      e?.error ?? "unavailable",
      typeof e?.message === "string" ? e.message : "Something went wrong.",
    );
  }
  if (!check(json)) throw new PlayApiError("unavailable", "The game server sent something unexpected.");
  return json;
}
export const practiceShow = (key: string, slot: number, seen: string[]) =>
  practicePost("/api/v1/practice/show", key, { slot, seen }, isShow);
export const practiceGuess = (
  key: string,
  req: { slot: number; questionId: string; value: number | null; total: number },
) => practicePost("/api/v1/practice/guess", key, req, isGuess);
