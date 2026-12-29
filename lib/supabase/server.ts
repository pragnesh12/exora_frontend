import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "@/lib/supabase/config";

/**
 * Creates a server-side Supabase client using the public anon/publishable key.
 * Returns null when Supabase environment variables are not configured yet so the
 * site gracefully falls back to content/site.ts.
 */
export function createServerSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) return null;

  return createClient(config.url, config.key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
