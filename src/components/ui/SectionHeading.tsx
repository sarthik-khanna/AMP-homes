import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        tone === "light" ? "text-bone" : "text-ink",
        className,
      )}
    >
      {eyebrow && (
        <p className={clsx("eyebrow mb-6", tone === "light" ? "text-bronze-light" : "text-bronze")}>{eyebrow}</p>
      )}
      <Tag className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</Tag>
      {intro && (
        <div
          className={clsx(
            "mt-6 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-bone/70" : "text-ink/65",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {intro}
        </div>
      )}
    </Reveal>
  );
}
