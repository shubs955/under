import { connection } from "next/server";
import { ShowRequest, ShowResponse } from "@/game/contract";
import { fail, handle, ok, readJson, serverSecret } from "@/lib/run/http";
import { show } from "@/lib/run/service";
import { playerOrNew } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { clientIp, rateKeys } from "@/lib/run/guard";
import { verifyTurnstile } from "@/lib/run/turnstile";

/** Shows the next question (never its answer) and starts its server timer. */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const { slot, turnstile } = await readJson(req, ShowRequest);
    const player = await playerOrNew(secret);
    // Starting the day (question 1) needs the invisible bot check once Turnstile is on.
    if (slot === 1 && !(await verifyTurnstile(turnstile, clientIp(req))))
      return fail("bad_request", "We couldn't check that you're not a bot. Reload and try again.");
    return ok(
      ShowResponse.parse(
        await show(supabaseRunStore(), player, slot, Date.now(), rateKeys(req, "show", player)),
      ),
    );
  } catch (e) {
    return handle(e);
  }
}
