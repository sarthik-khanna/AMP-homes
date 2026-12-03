"use server";

import { headers } from "next/headers";
import {
  clientIpFrom,
  createRateLimiter,
  enquirySchema,
  escapeHtml,
  readEnquiry,
  renderEnquiryEmail,
  subscribeSchema,
  toFieldErrors,
  type FormState,
} from "@/lib/enquiry";
import { sendMail } from "@/lib/mailer";
import { SITE } from "@/lib/site";

const WINDOW_MS = 10 * 60 * 1000;
const enquiryLimiter = createRateLimiter(5, WINDOW_MS);
const subscribeLimiter = createRateLimiter(5, WINDOW_MS);
// Site-wide ceiling per instance, so rotating spoofed IPs still cannot flood the inbox.
const globalLimiter = createRateLimiter(60, WINDOW_MS);

async function isAllowed(limiter: (key: string) => boolean): Promise<boolean> {
  const h = await headers();
  const ip = clientIpFrom((name) => h.get(name));
  return globalLimiter("all") && limiter(ip);
}

const FALLBACK = `Sorry, we couldn't send your message right now. Please call ${SITE.phones[0].display} or email ${SITE.email}.`;

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = readEnquiry(formData);

  // Honeypot: real visitors never see or fill this field.
  if (formData.get("company")) {
    return { status: "success", message: "Thank you! Your enquiry has been received." };
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: toFieldErrors(parsed.error),
      values: raw,
    };
  }

  if (!(await isAllowed(enquiryLimiter))) {
    return { status: "error", message: "Too many submissions. Please try again shortly.", values: raw };
  }

  const email = renderEnquiryEmail(parsed.data);
  const result = await sendMail({ ...email, replyTo: parsed.data.email });
  if (!result.ok) {
    return { status: "error", message: FALLBACK, values: raw };
  }

  return {
    status: "success",
    message: `Thank you, ${parsed.data.name.split(" ")[0]}. We've received your enquiry and will be in touch shortly.`,
  };
}

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const value = formData.get("email");
  const email = typeof value === "string" ? value : "";
  const values = { email };
  const parsed = subscribeSchema.safeParse({ email });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid email", values };
  }
  if (!(await isAllowed(subscribeLimiter))) {
    return { status: "error", message: "Too many attempts. Please try again shortly.", values };
  }

  const address = parsed.data.email;
  const result = await sendMail({
    subject: "New newsletter sign-up — AMP Custom Homes website",
    text: `Please add ${address} to the updates list.`,
    html: `<p>Please add <strong>${escapeHtml(address)}</strong> to the updates list.</p>`,
    replyTo: address,
  });
  if (!result.ok) {
    return { status: "error", message: "Sign-up is temporarily unavailable. Please try again later.", values };
  }
  return { status: "success", message: "You're on the list. Thank you for subscribing." };
}
