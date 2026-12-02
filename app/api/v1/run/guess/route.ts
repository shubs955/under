import { connection } from "next/server";
import { GuessRequest, GuessResponse } from "@/game/contract";
import { fail, handle, ok, readJson, serverSecret } from "@/lib/run/http";
import { guess } from "@/lib/run/service";
import { currentPlayer } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { rateKeys } from "@/lib/run/guard";

/** Locks a guess once; retries get the same result. Returns the answer, points and the crowd's shape. */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { slot, value } = await readJson(req, GuessRequest);
    const player = await currentPlayer(secret);
    if (!player) return fail("conflict", "Your session has expired. Reload to keep playing.");
    return ok(
      GuessResponse.parse(
        await guess(supabaseRunStore(), player, slot, value, Date.now(), rateKeys(req, "guess", player)),
      ),
    );
  } catch (e) {
    return handle(e);
  }
}
