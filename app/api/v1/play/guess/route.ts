import { connection } from "next/server";
import { GuessRequest, GuessResponse } from "@/game/contract";
import { fail, handle, ok, playSecret, readJson } from "@/lib/play/http";
import { guess } from "@/lib/play/service";
import { supabasePlayStore } from "@/lib/play/store";

/** Locks a guess and returns the answer, the score and a sample of the crowd. */
export async function POST(req: Request) {
  await connection();
  const secret = playSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { token, value } = await readJson(req, GuessRequest);
    return ok(GuessResponse.parse(await guess(supabasePlayStore(), token, value, secret)));
  } catch (e) {
    return handle(e);
  }
}
