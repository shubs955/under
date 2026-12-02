import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * The silent anonymous session: a random player id in a signed, httpOnly
 * cookie. No sign-in screen, no third-party auth call, no per-IP sign-up
 * limit (ADR 0005). Clearing site data or switching browsers starts a new
 * player, which the design accepts.
 */

const COOKIE = "under_sid";
const MAX_AGE = 400 * 24 * 60 * 60; // the longest browsers allow

function key(secret: string) {
  return createHmac("sha256", secret).update("under/session/v1").digest();
}

export function signSession(id: string, secret: string) {
  return `${id}.${createHmac("sha256", key(secret)).update(id).digest("base64url")}`;
}

export function readSession(value: string | undefined, secret: string): string | null {
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot < 0) return null;
  const id = value.slice(0, dot),
    sig = Buffer.from(value.slice(dot + 1), "base64url");
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const want = createHmac("sha256", key(secret)).update(id).digest();
  return sig.length === want.length && timingSafeEqual(sig, want) ? id : null;
}

/** The player id for this request, or null if the browser has no valid session yet. */
export async function currentPlayer(secret: string): Promise<string | null> {
  return readSession((await cookies()).get(COOKIE)?.value, secret);
}

/** The player id for this request, issuing a new session cookie if needed. */
export async function playerOrNew(secret: string): Promise<string> {
  const jar = await cookies();
  const existing = readSession(jar.get(COOKIE)?.value, secret);
  if (existing) return existing;
  const id = randomUUID();
  jar.set(COOKIE, signSession(id, secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  return id;
}

/** Forgets this browser's session (after its data is deleted). */
export async function clearSession() {
  (await cookies()).delete(COOKIE);
}
