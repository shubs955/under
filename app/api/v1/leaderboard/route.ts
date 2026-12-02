import { connection } from "next/server";
import { Leaderboard } from "@/game/contract";
import { fail, handle, ok, serverSecret } from "@/lib/run/http";
import { leaderboard } from "@/lib/run/service";
import { currentPlayer } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { rateKeys } from "@/lib/run/guard";

/** Today's top ten, house bots and players together, plus the caller's own row. */
export async function GET(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const player = await currentPlayer(secret);
    return ok(
      Leaderboard.parse(
        await leaderboard(supabaseRunStore(), player, Date.now(), 10, rateKeys(req, "leaderboard")),
      ),
    );
  } catch (e) {
    return handle(e);
  }
}
