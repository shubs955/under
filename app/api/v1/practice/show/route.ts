import { connection } from "next/server";
import { ShowResponse } from "@/game/contract";
import { fail, handle, ok, readJson } from "@/lib/run/http";
import { PracticeShow, practiceAllowed, practiceShow } from "@/lib/run/practice";

/** TEMPORARY test mode: a random far-future question. Needs the practice key. */
export async function POST(req: Request) {
  await connection();
  if (!practiceAllowed(req)) return fail("not_found", "Not found.");
  try {
    const { slot, seen } = await readJson(req, PracticeShow);
    return ok(ShowResponse.parse(await practiceShow(slot, seen, Date.now())));
  } catch (e) {
    return handle(e);
  }
}
