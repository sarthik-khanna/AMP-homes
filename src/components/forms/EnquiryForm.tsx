"use client";

import { useActionState, useEffect, useRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import clsx from "clsx";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/app/actions";
import { INITIAL_FORM_STATE, type Enquiry, type FormState } from "@/lib/enquiry";
import { FormStatus } from "@/components/forms/FormStatus";

type Tone = "light" | "dark";

interface EnquiryFormProps {
  tone?: Tone;
  defaultSubject?: string;
  idPrefix?: string;
}

export function EnquiryForm({ tone = "light", defaultSubject = "", idPrefix = "enquiry" }: EnquiryFormProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitEnquiry, INITIAL_FORM_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const field = (name: keyof Enquiry) => ({
    id: `${idPrefix}-${name}`,
    name,
    error: state.errors?.[name],
    defaultValue: state.status === "error" ? state.values?.[name] : undefined,
    tone,
  });

  return (
    <form ref={formRef} action={action} noValidate className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      <Field label="Your name" autoComplete="name" required {...field("name")} />
      <Field label="Email address" type="email" autoComplete="email" required {...field("email")} />
      <Field label="Phone number" type="tel" autoComplete="tel" {...field("phone")} />
      <Field
        label="Subject"
        {...field("subject")}
        defaultValue={state.status === "error" ? state.values?.subject : defaultSubject}
      />
      <TextArea label="Tell us about your project" required className="sm:col-span-2" {...field("message")} />

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${idPrefix}-company`}>Company</label>
        <input id={`${idPrefix}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-6 flex-1">
          <FormStatus state={state} tone={tone === "dark" ? "light" : "dark"} />
        </div>
        <button
          type="submit"
          disabled={pending}
          className={clsx(
            "group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 disabled:opacity-60",
            tone === "dark" ? "bg-bone text-ink hover:bg-bronze hover:text-bone" : "bg-ink text-bone hover:bg-bronze",
          )}
        >
          {pending ? "Sending…" : "Send enquiry"}
          {pending ? (
            <Loader2 aria-hidden className="size-4 animate-spin" />
          ) : (
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          )}
        </button>
      </div>
    </form>
  );
}

interface FieldBase {
  id: string;
  label: string;
  error?: string;
  tone: Tone;
  className?: string;
}

const inputClasses = (tone: Tone, error?: string) =>
  clsx(
    "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-6 text-base transition-colors focus:outline-none focus:ring-0",
    tone === "dark"
      ? "border-bone/25 text-bone placeholder:text-transparent focus:border-bronze-light"
      : "border-ink/20 text-ink placeholder:text-transparent focus:border-bronze",
    error && (tone === "dark" ? "border-red-300" : "border-red-600"),
  );

const labelClasses = (tone: Tone) =>
  clsx(
    "pointer-events-none absolute left-0 top-6 origin-left text-base transition-all duration-300 ease-luxe",
    "peer-focus:top-0 peer-focus:text-[0.68rem] peer-focus:uppercase peer-focus:tracking-[0.2em]",
    "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.68rem] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]",
    tone === "dark" ? "text-bone/55" : "text-ink/50",
  );

function ErrorText({ id, error, tone }: { id: string; error?: string; tone: Tone }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className={clsx("mt-2 text-xs", tone === "dark" ? "text-red-300" : "text-red-700")}>
      {error}
    </p>
  );
}

function Field({ id, label, error, tone, className, ...rest }: FieldBase & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={clsx("relative", className)}>
      <input
        id={id}
        placeholder={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClasses(tone, error)}
        {...rest}
      />
      <label htmlFor={id} className={labelClasses(tone)}>
        {label}
        {rest.required && <span aria-hidden> *</span>}
      </label>
      <ErrorText id={id} error={error} tone={tone} />
    </div>
  );
}

function TextArea({ id, label, error, tone, className, ...rest }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={clsx("relative", className)}>
      <textarea
        id={id}
        rows={4}
        placeholder={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={clsx(inputClasses(tone, error), "resize-none")}
        {...rest}
      />
      <label htmlFor={id} className={labelClasses(tone)}>
        {label}
        {rest.required && <span aria-hidden> *</span>}
      </label>
      <ErrorText id={id} error={error} tone={tone} />
    </div>
  );
}
