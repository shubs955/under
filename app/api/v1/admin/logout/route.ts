import { connection } from "next/server";
import { endAdminSession } from "@/lib/admin/auth";
import { ok } from "@/lib/run/http";

export async function POST() {
  await connection();
  await endAdminSession();
  return ok({ ok: true });
}
