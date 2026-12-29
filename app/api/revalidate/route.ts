import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

function isAuthorized(request: Request, secret: string) {
  const headerSecret = request.headers.get("x-revalidation-secret");
  const authHeader = request.headers.get("authorization");
  const bearer = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
  const provided = headerSecret ?? bearer ?? "";
  const expected = Buffer.from(secret);
  const actual = Buffer.from(provided);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

/**
 * Optional webhook endpoint for Supabase Database Webhooks.
 * Call POST /api/revalidate with header `x-revalidation-secret: <REVALIDATION_SECRET>`
 * to refresh the live site immediately after editing any content or video row.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATION_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "REVALIDATION_SECRET is not configured." },
      { status: 503 },
    );
  }

  if (!isAuthorized(request, secret)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");

  return NextResponse.json({ ok: true, revalidated: true, at: new Date().toISOString() });
}
