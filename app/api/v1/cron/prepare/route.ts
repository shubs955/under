import { connection } from "next/server";
import { dayNumber } from "@/game/day";
import { fail, handle, ok } from "@/lib/run/http";
import { prepareDay } from "@/lib/run/service";
import { supabaseRunStore } from "@/lib/run/store";
import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * Nightly job (Vercel Cron, see vercel.json): prepares today and tomorrow, so
 * midnight is just a date change. Idempotent. When CRON_SECRET is set, only
 * Vercel's scheduler (which sends it) may call this; the first finisher of a
 * day also prepares it on demand, so a missed run can't break the game.
 */
export const maxDuration = 60;

export async function GET(req: Request) {
  await connection();
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`)
    return fail("bad_request", "Not allowed.");
  try {
    const today = dayNumber(new Date());
    const store = supabaseRunStore();
    const done: number[] = [];
    for (const day of [today, today + 1]) {
      try {
        if (await prepareDay(store, day)) done.push(day);
      } catch (e) {
        if (day === today) throw e; // tomorrow may not be scheduled yet
      }
    }
    // Clear rate-limit windows older than an hour.
    const swept = await supabaseAdmin()
      .rpc("rate_sweep")
      .then(
        (r) => r.data ?? 0,
        () => 0,
      );
    return ok({ prepared: done, today, swept });
  } catch (e) {
    return handle(e);
  }
}
