import { z } from "zod";

/**
 * Environment variables, validated. Everything is optional at build time so
 * previews and CI build without secrets; `requireServerEnv()` fails loudly at
 * the moment a server feature actually needs a value.
 */

const publicSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.url().optional(),
  NEXT_PUBLIC_SITE_URL: z.url().optional(), // use siteUrl() from lib/site-url
});

const serverSchema = z.object({
  SUPABASE_SECRET_KEY: z.string().min(1).optional(),
  VERCEL_ENV: z.enum(["production", "preview", "development"]).optional(),
  VERCEL_GIT_COMMIT_SHA: z.string().optional(),
});

// Next inlines NEXT_PUBLIC_* only when referenced literally, so list them.
export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || undefined,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || undefined,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
});

export function serverEnv() {
  return serverSchema.parse({
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY || undefined,
    VERCEL_ENV: process.env.VERCEL_ENV || undefined,
    VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA || undefined,
  });
}

/** Throws a clear error if a required value is missing. */
export function required<T>(value: T | undefined, name: string): T {
  if (value === undefined) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const isProduction = () => serverEnv().VERCEL_ENV === "production";
