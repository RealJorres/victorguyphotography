import { z } from "zod";
import { addOns, packages, services, sizeTiers } from "@/content/real-estate";
import { sessions } from "@/content/portraits";

/**
 * Inquiry validation, shared by the forms (client-side hints) and the API
 * (authoritative check). Enum values are derived from content so a new package
 * or add-on is validated automatically.
 */

const enumOf = <T extends string>(values: readonly T[]) =>
  z.enum(values as [T, ...T[]], { error: "Choose one of the options." });

const sizeTierIds = sizeTiers.map((t) => t.id);
const packageIds = [...packages.map((p) => p.id), "none" as const];
const serviceIds = services.map((s) => s.id);
const addOnIds = addOns.map((a) => a.id);
const sessionIds = sessions.map((s) => s.id);

const trimmed = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .min(min, `${label} needs at least ${min} characters.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

const phone = z
  .string({ error: "Phone number is required." })
  .trim()
  .min(1, "Phone number is required.")
  .regex(/^[+()\-.\s\d]{7,20}$/, "Enter a valid phone number.");

/** YYYY-MM-DD that is not in the past (checked against the server clock, ±1 day for time zones). */
const futureDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
  .refine((value) => {
    const picked = Date.parse(`${value}T23:59:59Z`);
    return Number.isFinite(picked) && picked >= Date.now() - 24 * 60 * 60 * 1000;
  }, "Choose a date in the future.");

const base = {
  name: trimmed(2, 80, "Name"),
  email: z.string().trim().pipe(z.email("Enter a valid email address.").max(254)),
  phone,
  message: optionalText(2000),
  /** Honeypot: humans never see this field. Checked in the route so bots get a fake success. */
  website: z.string().max(500).optional().default(""),
  /** ms timestamp when the form was rendered; submissions faster than 3s are bots. */
  startedAt: z.number().int().positive(),
};

export const realEstateInquirySchema = z.object({
  kind: z.literal("real-estate"),
  ...base,
  brokerage: optionalText(120),
  address: trimmed(5, 160, "Property address"),
  city: trimmed(2, 60, "City"),
  preferredDate: futureDate,
  selection: z.object({
    sizeTier: enumOf(sizeTierIds),
    packageId: enumOf(packageIds),
    tour: z.enum(["zillow", "matterport"]),
    services: z.array(enumOf(serviceIds)).max(serviceIds.length),
    addOns: z.partialRecord(enumOf(addOnIds), z.number().int().min(0).max(50)),
  }),
});

export const portraitInquirySchema = z.object({
  kind: z.literal("portrait"),
  ...base,
  sessionId: enumOf(sessionIds),
  groupSize: z.coerce.number().int().min(1, "Group size is required.").max(200),
  preferredDate: futureDate,
  location: optionalText(120),
});

export const generalInquirySchema = z.object({
  kind: z.literal("general"),
  ...base,
  phone: phone.optional().or(z.literal("")).default(""),
  topic: z.enum(["Real estate", "Family or portrait session", "Something else"], { error: "Choose a topic." }),
  message: trimmed(10, 2000, "Message"),
});

export const inquirySchema = z.discriminatedUnion("kind", [
  realEstateInquirySchema,
  portraitInquirySchema,
  generalInquirySchema,
]);

export type Inquiry = z.infer<typeof inquirySchema>;
export type RealEstateInquiry = z.infer<typeof realEstateInquirySchema>;
export type PortraitInquiry = z.infer<typeof portraitInquirySchema>;
export type GeneralInquiry = z.infer<typeof generalInquirySchema>;

/** Flatten zod issues into { fieldName: message } for the form UI. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.filter((p) => typeof p === "string").at(-1) ?? "form";
    if (!(key in out)) out[String(key)] = issue.message;
  }
  return out;
}
