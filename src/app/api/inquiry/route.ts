import { NextResponse, type NextRequest } from "next/server";
import { sendInquiryEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { fieldErrors, inquirySchema } from "@/lib/schemas";
import { site } from "@/content/site";

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 3_000;

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * POST /api/inquiry
 * Accepts real-estate bookings, portrait session requests and general messages.
 * Responses: 200 { ok } | 400 { errors } | 403 | 413 | 415 | 429 | 502/503 { message }
 */
export async function POST(req: NextRequest) {
  // CSRF: browsers always send Origin on cross-site POSTs; reject anything not from this site.
  if (!sameOrigin(req)) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Send JSON." }, { status: 415 });
  }

  const limit = rateLimit(`inquiry:${clientIp(req)}`);
  if (!limit.ok) {
    return NextResponse.json(
      { message: `Too many requests. Try again in a few minutes, or call ${site.phone.display}.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ message: "Request too large." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ message: "Invalid JSON." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ errors: fieldErrors(parsed.error) }, { status: 400 });
  }

  const inquiry = parsed.data;

  // Bots fill the honeypot or submit instantly. Pretend success so they don't adapt.
  if (inquiry.website || Date.now() - inquiry.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const result = await sendInquiryEmail(inquiry);
  if (!result.ok) {
    return NextResponse.json(
      { message: `We couldn't send your request. Please call or text ${site.phone.display}.` },
      { status: result.reason === "not-configured" ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
