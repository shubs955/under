import { connection } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { fixAnswer } from "@/lib/admin/store";
import { handle, ok, readJson } from "@/lib/run/http";

/** Corrects an answer and rescores that question for the day. */
export async function POST(req: Request) {
  await connection();
  try {
    await requireAdmin();
    const b = await readJson(
      req,
      z.object({ day: z.number().int().min(1), questionId: z.string().max(16), answer: z.number().finite() }),
    );
    return ok(await fixAnswer(b.day, b.questionId, b.answer));
  } catch (e) {
    return handle(e);
  }
}
