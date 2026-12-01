import type { ApiError, GuessRequest, GuessResponse, ShowResponse } from "@/game/contract";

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
  isObj(x) && typeof x.token === "string" && typeof x.deadline === "number" && isObj(x.question);
const isGuess = (x: unknown): x is GuessResponse =>
  isObj(x) && typeof x.answer === "number" && Array.isArray(x.ghosts) && typeof x.span === "number";

async function post<T>(path: string, body: unknown, check: (x: unknown) => x is T): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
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

export const showQuestion = (slot: number) => post("/api/v1/play/show", { slot }, isShow);

/** Locks a guess, retrying once if the network drops. */
export async function lockGuess(req: GuessRequest) {
  try {
    return await post("/api/v1/play/guess", req, isGuess);
  } catch (e) {
    if (e instanceof PlayApiError && e.code === "network") return post("/api/v1/play/guess", req, isGuess);
    throw e;
  }
}
