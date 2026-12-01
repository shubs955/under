import { connection } from "next/server";
import { ShowRequest, ShowResponse } from "@/game/contract";
import { fail, handle, ok, playSecret, readJson } from "@/lib/play/http";
import { show } from "@/lib/play/service";
import { supabasePlayStore } from "@/lib/play/store";

/** Shows a question (no answer) and starts its server timer. */
export async function POST(req: Request) {
  await connection();
  const secret = playSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { slot } = await readJson(req, ShowRequest);
    return ok(ShowResponse.parse(await show(supabasePlayStore(), slot, secret)));
  } catch (e) {
    return handle(e);
  }
}
