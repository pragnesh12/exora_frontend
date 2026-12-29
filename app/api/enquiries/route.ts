import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check your enquiry details.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    // Graceful fallback while Supabase env vars aren't configured yet.
    return NextResponse.json({
      ok: true,
      saved: false,
      reason: "supabase_not_configured",
    });
  }

  const { name, phone, email, occasion, date, city, packageInterest, notes } = parsed.data;
  const { error } = await supabase.from("enquiries").insert({
    name,
    phone,
    email: email?.trim() || null,
    occasion,
    event_date: date,
    city,
    package_interest: packageInterest?.trim() || null,
    notes: notes?.trim() || null,
    status: "new",
    source: "website",
  });

  if (error) {
    console.error("[POST /api/enquiries] Supabase insert failed:", error);
    return NextResponse.json(
      { ok: false, saved: false, error: "Could not save enquiry right now." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, saved: true }, { status: 201 });
}
