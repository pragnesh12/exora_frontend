import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { createAuthServerClient, isAdminClaims } from "@/lib/supabase/auth-server";

export async function POST() {
  const supabase = await createAuthServerClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });
  }

  const { data, error } = await supabase.auth.getClaims();
  if (error || !isAdminClaims(data?.claims as Record<string, unknown> | undefined)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");

  return NextResponse.json({ ok: true, revalidated: true, at: new Date().toISOString() });
}
