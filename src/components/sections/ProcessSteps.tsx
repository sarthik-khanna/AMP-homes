import clsx from "clsx";
import { Reveal } from "@/components/ui/Reveal";

interface Step {
  title: string;
  text: string;
}

export function ProcessSteps({ steps, tone = "light" }: { steps: ReadonlyArray<Step>; tone?: "light" | "dark" }) {
  return (
    <ol className={clsx("grid gap-px overflow-hidden rounded-3xl md:grid-cols-2 xl:grid-cols-4", tone === "dark" ? "bg-bone/10" : "bg-ink/10")}>
      {steps.map((step, i) => (
        <li key={step.title} className={clsx("h-full", tone === "dark" ? "bg-ink" : "bg-bone")}>
          <Reveal delay={i * 0.08} className="flex h-full flex-col gap-10 p-8 lg:p-10">
            <span className={clsx("font-display text-6xl", tone === "dark" ? "text-bronze-light" : "text-bronze")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="mt-auto">
              <h3 className="text-2xl sm:text-3xl">{step.title}</h3>
              <p className={clsx("mt-3 text-sm leading-relaxed", tone === "dark" ? "text-bone/60" : "text-ink/60")}>{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
