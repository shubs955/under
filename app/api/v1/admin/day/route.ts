import { connection } from "next/server";
import { dayNumber } from "@/game/day";
import { requireAdmin } from "@/lib/admin/auth";
import { dayOverview } from "@/lib/admin/store";
import { handle, ok } from "@/lib/run/http";

export async function GET(req: Request) {
  await connection();
  try {
    await requireAdmin();
    const q = new URL(req.url).searchParams.get("day");
    const day = q ? Math.max(1, Math.floor(Number(q)) || 1) : dayNumber(new Date());
    return ok({ today: dayNumber(new Date()), ...(await dayOverview(day)) });
  } catch (e) {
    return handle(e);
  }
}
