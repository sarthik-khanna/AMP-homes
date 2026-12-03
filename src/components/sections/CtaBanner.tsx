import Image from "next/image";
import type { ReactNode } from "react";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

interface CtaBannerProps {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  image?: string;
}

export function CtaBanner({
  eyebrow = "Let's talk",
  title,
  text,
  image = "/images/site/structure.jpg",
}: CtaBannerProps) {
  return (
    <section className="container-luxe py-20 lg:py-28">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-bone sm:px-14 lg:px-20 lg:py-24">
        <Image src={image} alt="" fill sizes="90vw" className="-z-10 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-6 text-bronze-light">{eyebrow}</p>
            <h2 className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h2>
            {text && <p className="mt-6 max-w-xl text-bone/70">{text}</p>}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <LinkButton href="/contact" variant="light">
              Get a free quote
            </LinkButton>
            <a
              href={SITE.phones[0].href}
              className="inline-flex items-center rounded-full border border-bone/30 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 hover:border-bone hover:bg-bone hover:text-ink"
            >
              Call {SITE.phones[0].display}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
