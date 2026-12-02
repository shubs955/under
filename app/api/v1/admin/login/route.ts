import { connection } from "next/server";
import { z } from "zod";
import { adminKeyOk, startAdminSession } from "@/lib/admin/auth";
import { rateLimit } from "@/lib/run/guard";
import { fail, handle, ok, readJson } from "@/lib/run/http";

export async function POST(req: Request) {
  await connection();
  try {
    await rateLimit(req, "adminLogin");
    const { key } = await readJson(req, z.object({ key: z.string().max(200) }));
    if (!adminKeyOk(key)) return fail("bad_request", "That key isn't right.");
    await startAdminSession();
    return ok({ ok: true });
  } catch (e) {
    return handle(e);
  }
}
