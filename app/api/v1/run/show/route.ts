import { connection } from "next/server";
import { ShowRequest, ShowResponse } from "@/game/contract";
import { fail, handle, ok, readJson, serverSecret } from "@/lib/run/http";
import { show } from "@/lib/run/service";
import { playerOrNew } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";

/** Shows the next question (never its answer) and starts its server timer. */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { slot } = await readJson(req, ShowRequest);
    const player = await playerOrNew(secret);
    return ok(ShowResponse.parse(await show(supabaseRunStore(), player, slot, Date.now())));
  } catch (e) {
    return handle(e);
  }
}
