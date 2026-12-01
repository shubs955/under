import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

/**
 * A signed ticket handed out when a question is shown. It carries which
 * question was shown and its server deadline, so /guess can check the timer
 * without trusting the browser. Signed with a key derived from the server's
 * Supabase secret, so no extra secret has to be configured.
 *
 * Phase 3 moves this state into the runs and guesses tables; the token then
 * becomes a guess id.
 */

const Payload = z.object({
  v: z.literal(1),
  day: z.number().int(),
  slot: z.number().int(),
  q: z.string(),
  shown: z.number(),
  deadline: z.number(),
});
export type PlayTicket = z.infer<typeof Payload>;

function key(secret: string) {
  return createHmac("sha256", secret).update("under/play-ticket/v1").digest();
}

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");

export function signTicket(t: Omit<PlayTicket, "v">, secret: string): string {
  const body = b64(JSON.stringify({ v: 1, ...t }));
  const sig = b64(createHmac("sha256", key(secret)).update(body).digest());
  return `${body}.${sig}`;
}

/** Returns the ticket, or null if it was tampered with or is malformed. */
export function readTicket(token: string, secret: string): PlayTicket | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const want = createHmac("sha256", key(secret)).update(body).digest();
  const got = Buffer.from(sig, "base64url");
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try {
    const parsed = Payload.safeParse(JSON.parse(Buffer.from(body, "base64url").toString("utf8")));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
