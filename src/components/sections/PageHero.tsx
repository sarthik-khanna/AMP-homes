import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string | StaticImageData;
  imageAlt: string;
  crumbs: ReadonlyArray<{ name: string; path: string }>;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, intro, image, imageAlt, crumbs, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-bone">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          className="animate-kenburns object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
      </div>

      <div className="container-luxe flex min-h-[78svh] flex-col justify-end pb-16 pt-44 lg:min-h-[82svh] lg:pb-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-bone/55">
              <li>
                <Link href="/" className="transition-colors hover:text-bone">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  <ChevronRight aria-hidden className="size-3" />
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-bone">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="transition-colors hover:text-bone">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mb-6 text-bronze-light">{eyebrow}</p>
          <h1 className="max-w-5xl text-5xl leading-[0.95] sm:text-7xl lg:text-8xl xl:text-[7.5rem]">{title}</h1>
        </Reveal>
        {(intro || children) && (
          <Reveal delay={0.15} className="mt-10 grid gap-8 border-t border-bone/15 pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            {intro && <div className="max-w-2xl text-base leading-relaxed text-bone/70 sm:text-lg">{intro}</div>}
            {children}
          </Reveal>
        )}
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </section>
  );
}
