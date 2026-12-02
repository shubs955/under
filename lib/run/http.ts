import "server-only";
import type { ZodType } from "zod";
import type { ApiError } from "@/game/contract";
import { RunError } from "./service";

const STATUS: Record<ApiError["error"], number> = {
  bad_request: 400,
  not_found: 404,
  conflict: 409,
  rate_limited: 429,
  unavailable: 503,
};
const NO_STORE = { "Cache-Control": "no-store" };

export function fail(code: ApiError["error"], message: string) {
  return Response.json({ error: code, message } satisfies ApiError, {
    status: STATUS[code],
    headers: NO_STORE,
  });
}

export function ok(body: unknown) {
  return Response.json(body, { headers: NO_STORE });
}

export async function readJson<T>(req: Request, schema: ZodType<T>): Promise<T> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    throw new RunError("bad_request", "The request body must be JSON.");
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new RunError("bad_request", parsed.error.issues[0]?.message ?? "Bad request.");
  return parsed.data;
}

export function serverSecret(): string | null {
  return process.env.SUPABASE_SECRET_KEY || null;
}

/** Turns thrown errors into API responses; unexpected ones are logged. */
export function handle(e: unknown) {
  if (e instanceof RunError) return fail(e.code, e.message);
  console.error("play api error", e);
  return fail("unavailable", "Something went wrong on our side. Try again in a moment.");
}
