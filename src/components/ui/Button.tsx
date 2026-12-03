import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "ghost-light";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-ink text-bone hover:bg-bronze",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone",
  light: "bg-bone text-ink hover:bg-bronze hover:text-bone",
  "ghost-light": "border border-bone/30 text-bone hover:border-bone hover:bg-bone hover:text-ink",
};

export const buttonClasses = (variant: Variant = "solid", className?: string): string =>
  clsx(
    "group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ease-luxe",
    VARIANTS[variant],
    className,
  );

interface LinkButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
}

export function LinkButton({ variant = "solid", className, children, arrow = true, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...rest}>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
        />
      )}
    </Link>
  );
}

interface TextLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  className?: string;
  children: ReactNode;
}

export function TextLink({ className, children, ...rest }: TextLinkProps) {
  return (
    <Link
      className={clsx(
        "group inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em]",
        className,
      )}
      {...rest}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-luxe group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" />
    </Link>
  );
}
