import { connection } from "next/server";
import { dayNumber } from "@/game/day";

/** Uptime check target. Reports the build and today's day number. */
export async function GET() {
  await connection(); // always run per request, never cached
  const now = new Date();
  return Response.json(
    {
      ok: true,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
      env: process.env.VERCEL_ENV ?? "development",
      day: dayNumber(now),
      time: now.toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
