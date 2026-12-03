import { describe, expect, it } from "vitest";
import {
  clientIpFrom,
  createRateLimiter,
  enquirySchema,
  escapeHtml,
  readEnquiry,
  renderEnquiryEmail,
  singleLine,
  subscribeSchema,
  toFieldErrors,
} from "@/lib/enquiry";

const valid = {
  name: "Jane Citizen",
  email: "Jane@Example.com ",
  phone: "0411 575 298",
  subject: "Double storey",
  message: "We'd like a quote for a double storey home in Box Hill.",
};

describe("enquirySchema", () => {
  it("accepts a complete enquiry and normalises the email", () => {
    const result = enquirySchema.parse(valid);
    expect(result.email).toBe("jane@example.com");
    expect(result.name).toBe("Jane Citizen");
  });

  it("treats phone and subject as optional", () => {
    const result = enquirySchema.parse({ ...valid, phone: undefined, subject: undefined });
    expect(result.phone).toBe("");
    expect(result.subject).toBe("");
  });

  it("returns a friendly error per invalid field", () => {
    const result = enquirySchema.safeParse({ name: "J", email: "nope", phone: "abc", subject: "", message: "hi" });
    expect(result.success).toBe(false);
    if (result.success) return;
    const errors = toFieldErrors(result.error);
    expect(errors.name).toMatch(/name/i);
    expect(errors.email).toMatch(/valid email/i);
    expect(errors.phone).toMatch(/phone/i);
    expect(errors.message).toMatch(/more/i);
  });

  it("rejects overly long messages", () => {
    const result = enquirySchema.safeParse({ ...valid, message: "x".repeat(4001) });
    expect(result.success).toBe(false);
  });
});

describe("subscribeSchema", () => {
  it("validates email addresses", () => {
    expect(subscribeSchema.safeParse({ email: "a@b.co" }).success).toBe(true);
    expect(subscribeSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
  });
});

describe("readEnquiry", () => {
  it("reads string fields and ignores files or missing keys", () => {
    const fd = new FormData();
    fd.set("name", "Sam");
    fd.set("message", new Blob(["file"]));
    expect(readEnquiry(fd)).toEqual({ name: "Sam", email: "", phone: "", subject: "", message: "" });
  });
});

describe("escapeHtml / singleLine", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("x")</script> & 'y'`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;",
    );
  });

  it("removes line breaks to prevent header injection", () => {
    expect(singleLine("Hello\r\nBcc: evil@example.com")).toBe("Hello Bcc: evil@example.com");
  });
});

describe("renderEnquiryEmail", () => {
  it("escapes user content in the HTML body and builds a single-line subject", () => {
    const email = renderEnquiryEmail(
      enquirySchema.parse({ ...valid, name: "Eve <b>", subject: "Hi\nBcc: x@y.z", message: "<img src=x onerror=alert(1)>" }),
    );
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.subject).toContain("Eve <b>");
    expect(email.html).not.toContain("<img");
    expect(email.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(email.text).toContain("Email: jane@example.com");
  });

  it("uses dashes for empty optional fields", () => {
    const email = renderEnquiryEmail(enquirySchema.parse({ ...valid, phone: "", subject: "" }));
    expect(email.text).toContain("Phone: —");
    expect(email.subject).toBe("New website enquiry from Jane Citizen");
  });
});

describe("clientIpFrom", () => {
  const from = (headers: Record<string, string>) => clientIpFrom((n) => headers[n] ?? null);

  it("prefers the platform-set x-real-ip", () => {
    expect(from({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "9.9.9.9" })).toBe("1.1.1.1");
  });

  it("uses the right-most forwarded hop, ignoring client-spoofed left entries", () => {
    expect(from({ "x-forwarded-for": "6.6.6.6, 2.2.2.2" })).toBe("2.2.2.2");
  });

  it("falls back to 'unknown'", () => {
    expect(from({})).toBe("unknown");
  });
});

describe("createRateLimiter", () => {
  it("caps tracked keys so spoofed keys cannot grow memory", () => {
    const allow = createRateLimiter(1, 1000, 3);
    for (const k of ["a", "b", "c", "d", "e"]) expect(allow(k, 0)).toBe(true);
    // "a" was evicted as the oldest key, so it gets a fresh window.
    expect(allow("a", 1)).toBe(true);
    expect(allow("e", 1)).toBe(false);
  });

  it("blocks after the limit and resets after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 10)).toBe(true);
    expect(allow("ip", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("ip", 1001)).toBe(true);
  });
});
