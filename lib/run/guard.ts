import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { RunError, type RateKeys } from "./service";

/**
 * Per-session and per-IP rate limits on the play API, counted in Postgres
 * (rate_hit) so every server instance shares them. Limits are generous: a
 * whole school on one Wi-Fi address still fits under the IP caps. If the
 * counter itself fails, requests go through (the game matters more).
 */

type Limit = { session?: number; ip: number }; // hits per minute
export const LIMITS = {
  state: { ip: 600 },
  show: { session: 20, ip: 600 },
  guess: { session: 30, ip: 600 },
  finish: { session: 10, ip: 300 },
  initials: { session: 10, ip: 120 },
  leaderboard: { ip: 600 },
  adminLogin: { ip: 10 },
} satisfies Record<string, Limit>;

export function clientIp(req: Request): string {
  // LOAD-TEST BRANCH ONLY (never merged): each virtual player sends its own
  // address, since on Vercel they'd all share the test machine's one IP.
  if (process.env.VERCEL_GIT_COMMIT_REF === "load-test") {
    const t = req.headers.get("x-load-test-ip");
    if (t) return t.slice(0, 64);
  }
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim().slice(0, 64);
}

/** Counts every key in one database round trip; true when all are under their limits. */
async function hitAll(keys: string[], maxes: number[]): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin()
      .rpc("rate_hit_many", { p_keys: keys, p_maxes: maxes, p_window_seconds: 60 })
      .abortSignal(AbortSignal.timeout(2000));
    if (error) throw error;
    return data !== false;
  } catch (e) {
    console.warn("rate limit check failed; letting the request through", e);
    return true;
  }
}

/** This request's rate-limit keys, for checking inside the same database call as the work. */
export function rateKeys(req: Request, name: keyof typeof LIMITS, player?: string | null): RateKeys {
  const l: Limit = LIMITS[name];
  const keys = [`${name}:ip:${clientIp(req)}`];
  const maxes = [l.ip];
  if (player && l.session) {
    keys.push(`${name}:sid:${player}`);
    maxes.push(l.session);
  }
  return { keys, maxes };
}

/** Throws a 429 RunError when this session or address is over its limit. */
export async function rateLimit(req: Request, name: keyof typeof LIMITS, player?: string | null) {
  const l: Limit = LIMITS[name];
  const keys = [`${name}:ip:${clientIp(req)}`];
  const maxes = [l.ip];
  if (player && l.session) {
    keys.push(`${name}:sid:${player}`);
    maxes.push(l.session);
  }
  if (!(await hitAll(keys, maxes)))
    throw new RunError("rate_limited", "Slow down a little and try again in a minute.");
}
