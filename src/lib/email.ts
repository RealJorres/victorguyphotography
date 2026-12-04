import "server-only";
import { Resend } from "resend";
import { packages, sizeTiers } from "@/content/real-estate";
import { sessions } from "@/content/portraits";
import { site } from "@/content/site";
import { calculateQuote } from "@/lib/quote";
import type { Inquiry } from "@/lib/schemas";
import { escapeHtml, formatPrice } from "@/lib/utils";

interface Row {
  label: string;
  value: string;
}

function buildRows(inquiry: Inquiry): { subject: string; rows: Row[] } {
  const common: Row[] = [
    { label: "Name", value: inquiry.name },
    { label: "Email", value: inquiry.email },
    { label: "Phone", value: inquiry.phone || "—" },
  ];

  switch (inquiry.kind) {
    case "real-estate": {
      const q = calculateQuote(inquiry.selection);
      const pkg = packages.find((p) => p.id === inquiry.selection.packageId);
      const size = sizeTiers.find((t) => t.id === inquiry.selection.sizeTier);
      const total = q.needsCustomQuote
        ? "Custom quote needed"
        : `${q.isMinimum ? "From " : ""}${formatPrice(q.total)}`;
      return {
        subject: `Listing shoot: ${inquiry.address} (${inquiry.preferredDate})`,
        rows: [
          ...common,
          { label: "Brokerage", value: inquiry.brokerage || "—" },
          { label: "Property", value: `${inquiry.address}, ${inquiry.city}` },
          { label: "Size", value: size?.label ?? "" },
          { label: "Preferred date", value: inquiry.preferredDate },
          { label: "Package", value: pkg ? pkg.name : "No package (à la carte)" },
          {
            label: "Items",
            value: q.lines
              .map((l) => `${l.label}: ${l.amount === null ? "quote" : (l.startingAt ? "from " : "") + formatPrice(l.amount)}`)
              .join("\n"),
          },
          { label: "Estimated total", value: total },
          { label: "Notes", value: inquiry.message || "—" },
        ],
      };
    }
    case "portrait": {
      const session = sessions.find((s) => s.id === inquiry.sessionId);
      return {
        subject: `Portrait session: ${inquiry.name} (${inquiry.preferredDate})`,
        rows: [
          ...common,
          { label: "Session", value: session ? `${session.name} (${formatPrice(session.price)})` : "" },
          { label: "Group size", value: String(inquiry.groupSize) },
          { label: "Preferred date", value: inquiry.preferredDate },
          { label: "Location", value: inquiry.location || "—" },
          { label: "Notes", value: inquiry.message || "—" },
        ],
      };
    }
    case "general":
      return {
        subject: `Website message: ${inquiry.topic}`,
        rows: [...common, { label: "Topic", value: inquiry.topic }, { label: "Message", value: inquiry.message }],
      };
  }
}

function renderHtml(subject: string, rows: Row[]) {
  const body = rows
    .map(
      (r) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#4b6266;font-weight:600">${escapeHtml(r.label)}</th>` +
        `<td style="padding:6px 0;white-space:pre-line">${escapeHtml(r.value)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#13272d">
<h2 style="font-weight:600">${escapeHtml(subject)}</h2><table cellspacing="0">${body}</table></div>`;
}

function renderText(rows: Row[]) {
  return rows.map((r) => `${r.label}: ${r.value}`).join("\n");
}

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "provider-error" };

/** Send the inquiry to the studio inbox. Reply-To is the client so Victor can just hit Reply. */
export async function sendInquiryEmail(inquiry: Inquiry): Promise<SendResult> {
  const { subject, rows } = buildRows(inquiry);
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[inquiry] RESEND_API_KEY not set; email not sent.\n${subject}\n${renderText(rows)}`);
      return { ok: true };
    }
    console.error("[inquiry] RESEND_API_KEY is missing in production.");
    return { ok: false, reason: "not-configured" };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.INQUIRY_FROM_EMAIL ?? `${site.name} <bookings@victorguyphotography.com>`,
    to: process.env.INQUIRY_TO_EMAIL ?? site.email,
    replyTo: inquiry.email,
    subject,
    html: renderHtml(subject, rows),
    text: renderText(rows),
  });

  if (error) {
    console.error("[inquiry] Resend error", error.name, error.message);
    return { ok: false, reason: "provider-error" };
  }
  return { ok: true };
}
