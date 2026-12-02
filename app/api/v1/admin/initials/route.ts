import { connection } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { clearInitials } from "@/lib/admin/store";
import { handle, ok, readJson } from "@/lib/run/http";

/** Clears a player's initials, optionally adding them to the blocklist. */
export async function POST(req: Request) {
  await connection();
  try {
    await requireAdmin();
    const b = await readJson(req, z.object({ playerId: z.string().uuid(), block: z.boolean() }));
    return ok(await clearInitials(b.playerId, b.block));
  } catch (e) {
    return handle(e);
  }
}
