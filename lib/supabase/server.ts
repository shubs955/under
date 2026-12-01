import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/supabase/database.types";
import { publicEnv, required } from "@/lib/env";

/**
 * Supabase client acting as the current visitor (their anonymous session),
 * subject to row-level security. Use in Server Components and Route Handlers.
 */
export async function supabaseForRequest() {
  const cookieStore = await cookies();
  return createServerClient<Database>(
    required(publicEnv.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL"),
    required(publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => {
          try {
            toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Called from a Server Component, where cookies are read-only.
            // The session is refreshed in Route Handlers instead.
          }
        },
      },
    },
  );
}
