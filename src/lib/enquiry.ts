import { z } from "zod";

const MAX_MESSAGE = 4000;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120, "Name is too long"),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .regex(/^[0-9+()\-\s]*$/, "Please enter a valid phone number")
    .optional()
    .default(""),
  subject: z.string().trim().max(160, "Subject is too long").optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (10+ characters)")
    .max(MAX_MESSAGE, `Message must be under ${MAX_MESSAGE} characters`),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export const subscribeSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address")),
});

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
  errors?: FieldErrors;
  values?: Partial<Enquiry>;
}

export const INITIAL_FORM_STATE: FormState = { status: "idle", message: "" };

export function readEnquiry(formData: FormData): Record<keyof Enquiry, string> {
  const get = (key: string): string => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    subject: get("subject"),
    message: get("message"),
  };
}

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof Enquiry] = issue.message;
    }
  }
  return errors;
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * Picks the client IP from proxy headers. Prefers `x-real-ip` (set by the
 * platform), then the right-most `x-forwarded-for` hop — the one added by the
 * nearest proxy — because left-most entries are client-controlled.
 */
export function clientIpFrom(get: (name: string) => string | null): string {
  const real = get("x-real-ip")?.trim();
  if (real) return real;
  const hops = get("x-forwarded-for")?.split(",").map((h) => h.trim()).filter(Boolean) ?? [];
  return hops.at(-1) ?? "unknown";
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch] ?? ch);
}

/** Strip CR/LF so user input can never inject extra mail headers. */
export function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function renderEnquiryEmail(enquiry: Enquiry): { subject: string; text: string; html: string } {
  const subject = singleLine(
    `New website enquiry from ${enquiry.name}${enquiry.subject ? ` — ${enquiry.subject}` : ""}`,
  ).slice(0, 200);

  const rows: ReadonlyArray<[string, string]> = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "—"],
    ["Subject", enquiry.subject || "—"],
  ];

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", enquiry.message].join("\n");

  const html = `<div style="font-family:Helvetica,Arial,sans-serif;color:#15130f;max-width:560px">
<h2 style="font-weight:400;margin:0 0 16px">New enquiry — AMP Custom Homes website</h2>
<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#857a6c">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<p style="font-size:14px;line-height:1.6;white-space:pre-wrap;border-top:1px solid #ebe4d8;padding-top:16px">${escapeHtml(
    enquiry.message,
  )}</p></div>`;

  return { subject, text, html };
}

/**
 * Simple fixed-window limiter. In-memory, so it applies per server instance.
 * Expired keys are pruned, and the map is capped at `maxKeys` so spoofed keys
 * cannot grow memory without bound.
 */
export function createRateLimiter(limit: number, windowMs: number, maxKeys = 5000) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  const prune = (now: number) => {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    while (hits.size >= maxKeys) {
      const oldest = hits.keys().next().value;
      if (oldest === undefined) break;
      hits.delete(oldest);
    }
  };

  return function isAllowed(key: string, now: number = Date.now()): boolean {
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      if (!entry && hits.size >= maxKeys) prune(now);
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (entry.count >= limit) return false;
    hits.set(key, { count: entry.count + 1, resetAt: entry.resetAt });
    return true;
  };
}
