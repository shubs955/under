import { connection } from "next/server";
import { GuessResponse } from "@/game/contract";
import { fail, handle, ok, readJson } from "@/lib/run/http";
import { PracticeGuess, practiceAllowed, practiceGuess } from "@/lib/run/practice";

/** TEMPORARY test mode: scores a guess against the seed crowd. Writes nothing. */
export async function POST(req: Request) {
  await connection();
  if (!practiceAllowed(req)) return fail("not_found", "Not found.");
  try {
    return ok(GuessResponse.parse(await practiceGuess(await readJson(req, PracticeGuess))));
  } catch (e) {
    return handle(e);
  }
}
