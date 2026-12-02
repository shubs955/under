import { connection } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { setVoided } from "@/lib/admin/store";
import { handle, ok, readJson } from "@/lib/run/http";

/** Voids (or restores) a question for the day and rescores it. */
export async function POST(req: Request) {
  await connection();
  try {
    await requireAdmin();
    const b = await readJson(
      req,
      z.object({ day: z.number().int().min(1), questionId: z.string().max(16), voided: z.boolean() }),
    );
    return ok(await setVoided(b.day, b.questionId, b.voided));
  } catch (e) {
    return handle(e);
  }
}
