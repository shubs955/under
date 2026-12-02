import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { RunError } from "./service";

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
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim().slice(0, 64);
}

async function hit(key: string, max: number): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin()
      .rpc("rate_hit", { p_key: key, p_window_seconds: 60, p_max: max })
      .abortSignal(AbortSignal.timeout(2000));
    if (error) throw error;
    return data !== false;
  } catch (e) {
    console.warn("rate limit check failed; letting the request through", e);
    return true;
  }
}

/** Throws a 429 RunError when this session or address is over its limit. */
export async function rateLimit(req: Request, name: keyof typeof LIMITS, player?: string | null) {
  const l: Limit = LIMITS[name];
  const checks = [hit(`${name}:ip:${clientIp(req)}`, l.ip)];
  if (player && l.session) checks.push(hit(`${name}:sid:${player}`, l.session));
  if ((await Promise.all(checks)).some((okay) => !okay))
    throw new RunError("rate_limited", "Slow down a little and try again in a minute.");
}
