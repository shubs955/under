import { connection } from "next/server";
import { StateResponse } from "@/game/contract";
import { fail, handle, ok, serverSecret } from "@/lib/run/http";
import { state } from "@/lib/run/service";
import { currentPlayer } from "@/lib/run/session";
import { supabaseRunStore } from "@/lib/run/store";
import { dayNumber } from "@/game/day";
import { rateLimit } from "@/lib/run/guard";

/** Where today's run stands, so a reload picks up exactly where the player left off. */
export async function GET(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const now = Date.now();
    const player = await currentPlayer(secret);
    await rateLimit(req, "state");
    if (!player)
      return ok(
        StateResponse.parse({
          day: dayNumber(new Date(now)),
          slots: 5,
          total: 0,
          rounds: [],
          open: null,
          nextSlot: 1,
          finished: null,
          serverNow: now,
        }),
      );
    return ok(StateResponse.parse(await state(supabaseRunStore(), player, now)));
  } catch (e) {
    return handle(e);
  }
}
