import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { publicEnv, required, serverEnv } from "@/lib/env";

/**
 * Privileged client that bypasses row-level security. Server only: scoring,
 * the nightly job and admin actions. Never import this from client code
 * (the "server-only" import makes the build fail if you do).
 */
export function supabaseAdmin() {
  return createClient<Database>(
    required(publicEnv.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL"),
    required(serverEnv().SUPABASE_SECRET_KEY, "SUPABASE_SECRET_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
