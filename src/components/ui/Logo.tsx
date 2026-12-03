import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import logoInk from "../../../public/images/brand/logo-ink.png";
import logoBone from "../../../public/images/brand/logo-bone.png";

interface LogoProps {
  tone: "ink" | "bone";
  className?: string;
  priority?: boolean;
}

export function Logo({ tone, className, priority = false }: LogoProps) {
  return (
    <Link href="/" aria-label="AMP Custom Homes — home" className={clsx("block shrink-0", className)}>
      <Image
        src={tone === "ink" ? logoInk : logoBone}
        alt="AMP Custom Homes"
        className="h-full w-auto"
        sizes="160px"
        loading={priority ? "eager" : "lazy"}
      />
    </Link>
  );
}
