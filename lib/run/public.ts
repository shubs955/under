import "server-only";
import { cacheLife } from "next/cache";
import type { PublicResult } from "@/game/contract";
import { publicResult } from "./service";
import { supabaseRunStore } from "./store";

/**
 * A shared result, cached for a few minutes: a finished run's total and
 * squares don't change, and the "beat N%" line can lag a little.
 */
export async function sharedResult(id: string): Promise<PublicResult | null> {
  "use cache";
  cacheLife("minutes");
  if (!process.env.SUPABASE_SECRET_KEY) return null;
  try {
    return await publicResult(supabaseRunStore(), id);
  } catch {
    return null;
  }
}
