import { connection } from "next/server";
import { rateLimit } from "@/lib/run/guard";
import { fail, handle, ok, serverSecret } from "@/lib/run/http";
import { clearSession, currentPlayer } from "@/lib/run/session";
import { supabaseAdmin } from "@/lib/supabase/admin";

/**
 * Deletes everything stored for this browser's session: the player row, and
 * with it every run and guess (the database cascades), then the cookie.
 */
export async function POST(req: Request) {
  await connection();
  const secret = serverSecret();
  if (!secret) return fail("unavailable", "The game server isn't configured.");
  try {
    const player = await currentPlayer(secret);
    await rateLimit(req, "finish", player);
    if (!player) return ok({ deleted: false });
    const { error } = await supabaseAdmin().from("players").delete().eq("id", player);
    if (error) throw new Error(error.message);
    await clearSession();
    return ok({ deleted: true });
  } catch (e) {
    return handle(e);
  }
}
