import { connection } from "next/server";
import { dayNumber } from "@/game/day";
import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * Uptime check target. Reports the build, today's day number, and whether
 * the database is reachable and has a schedule loaded. Never returns secrets.
 */
export async function GET() {
  await connection(); // always run per request, never cached
  const now = new Date();
  const day = dayNumber(now);
  const db = await checkDatabase();
  return Response.json(
    {
      ok: db.status !== "error",
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
      env: process.env.VERCEL_ENV ?? "development",
      day,
      time: now.toISOString(),
      db,
    },
    { status: db.status === "error" ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}

type DbHealth =
  | { status: "not_configured" }
  | { status: "ok"; days_scheduled: number }
  | { status: "error"; message: string };

async function checkDatabase(): Promise<DbHealth> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) {
    return { status: "not_configured" };
  }
  try {
    const { count, error } = await supabaseAdmin()
      .from("days")
      .select("*", { count: "exact", head: true })
      .abortSignal(AbortSignal.timeout(3000));
    if (error) return { status: "error", message: error.message };
    return { status: "ok", days_scheduled: count ?? 0 };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "unknown" };
  }
}
