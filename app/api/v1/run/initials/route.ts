import { connection } from "next/server";
import { InitialsRequest } from "@/game/contract";
import { fail, handle, ok, readJson, serverSecret } from "@/lib/run/http";
import { setInitials } from "@/lib/run/service";
import { currentPlayer } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { rateLimit } from "@/lib/run/guard";

/** Saves the player's three initials for the leaderboard. */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { initials } = await readJson(req, InitialsRequest);
    const player = await currentPlayer(secret);
    if (!player) return fail("conflict", "Play today's game first.");
    await rateLimit(req, "initials", player);
    return ok(await setInitials(supabaseRunStore(), player, initials));
  } catch (e) {
    return handle(e);
  }
}
