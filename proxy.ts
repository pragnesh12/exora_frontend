import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  // Keep proxy scoped strictly to admin routes so the public site stays fast & ISR-cached.
  matcher: ["/role/:path*", "/api/admin/:path*"],
};
