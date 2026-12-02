import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { serverSecret } from "@/lib/run/http";
import { RunError } from "@/lib/run/service";

/**
 * The admin page's sign-in: one key, checked against its SHA-256 below (the
 * key itself isn't in the repo), then a signed httpOnly cookie for 12 hours.
 * To rotate the key, replace the hash.
 */
const ADMIN_KEY_SHA256 = "01986b317cf3990b96a5383e3581d9c3fc7767c69530741c55308519ee70e880";
const COOKIE = "under_admin";
const HOURS = 12;

const sign = (exp: number, secret: string) =>
  createHmac("sha256", secret).update(`under/admin/v1|${exp}`).digest("base64url");

export function adminKeyOk(key: string): boolean {
  const a = createHash("sha256").update(key).digest();
  return timingSafeEqual(a, Buffer.from(ADMIN_KEY_SHA256, "hex"));
}

export async function startAdminSession() {
  const secret = serverSecret();
  if (!secret) throw new RunError("unavailable", "The server isn't configured.");
  const exp = Date.now() + HOURS * 3600_000;
  (await cookies()).set(COOKIE, `${exp}.${sign(exp, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: HOURS * 3600,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const secret = serverSecret();
  const v = (await cookies()).get(COOKIE)?.value;
  if (!secret || !v) return false;
  const [expS, sig = ""] = v.split(".");
  const exp = Number(expS);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const want = Buffer.from(sign(exp, secret));
  const got = Buffer.from(sig);
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new RunError("not_found", "Not found.");
}
