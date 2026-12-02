import { connection } from "next/server";
import { Summary } from "@/game/contract";
import { fail, handle, ok, serverSecret } from "@/lib/run/http";
import { finish } from "@/lib/run/service";
import { currentPlayer } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { rateKeys } from "@/lib/run/guard";

/** Scores and ranks the day, once. Calling it again returns the same summary. */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const player = await currentPlayer(secret);
    if (!player) return fail("conflict", "Your session has expired.");
    return ok(
      Summary.parse(await finish(supabaseRunStore(), player, Date.now(), rateKeys(req, "finish", player))),
    );
  } catch (e) {
    return handle(e);
  }
}
