import "server-only";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

const SMTP_TIMEOUT_MS = 10_000;

export interface MailMessage {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

function readConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT ?? 587);
  return {
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    to: process.env.MAIL_TO ?? SITE.email,
    from: process.env.MAIL_FROM ?? `AMP Custom Homes Website <${user}>`,
  };
}

export async function sendMail(message: MailMessage): Promise<SendResult> {
  const config = readConfig();
  if (!config) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[mailer] SMTP not configured — enquiry not sent:", message.subject);
    }
    return { ok: false, reason: "not-configured" };
  }

  try {
    const transport = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.auth,
      connectionTimeout: SMTP_TIMEOUT_MS,
      greetingTimeout: SMTP_TIMEOUT_MS,
      socketTimeout: SMTP_TIMEOUT_MS,
    });
    await transport.sendMail({
      to: config.to,
      from: config.from,
      replyTo: message.replyTo,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
    return { ok: true };
  } catch (error: unknown) {
    console.error("[mailer] Failed to send email:", error instanceof Error ? error.message : error);
    return { ok: false, reason: "failed" };
  }
}
