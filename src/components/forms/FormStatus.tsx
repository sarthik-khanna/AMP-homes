import clsx from "clsx";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { FormState } from "@/lib/enquiry";

export function FormStatus({ state, tone = "dark" }: { state: FormState; tone?: "dark" | "light" }) {
  if (state.status === "idle" || !state.message) return null;
  const ok = state.status === "success";
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <p
      role={ok ? "status" : "alert"}
      className={clsx(
        "flex items-start gap-2 text-sm",
        ok ? (tone === "light" ? "text-bronze-light" : "text-emerald-800") : tone === "light" ? "text-red-300" : "text-red-700",
      )}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      {state.message}
    </p>
  );
}
