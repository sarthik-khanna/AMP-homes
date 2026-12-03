"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { subscribe } from "@/app/actions";
import { INITIAL_FORM_STATE } from "@/lib/enquiry";
import { FormStatus } from "@/components/forms/FormStatus";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, INITIAL_FORM_STATE);

  return (
    <form action={action} className="w-full max-w-md space-y-3" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center rounded-full border border-bone/20 bg-bone/5 p-1.5 pl-6 transition-colors focus-within:border-bronze-light">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.status === "error" ? state.values?.email : undefined}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-bone placeholder:text-bone/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          aria-label="Subscribe to updates"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-bronze text-bone transition-colors hover:bg-bronze-light disabled:opacity-60"
        >
          {pending ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <FormStatus state={state} tone="light" />
    </form>
  );
}
