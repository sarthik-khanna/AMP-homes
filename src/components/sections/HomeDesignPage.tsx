import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DesignGrid } from "@/components/gallery/DesignGrid";
import { Reveal } from "@/components/ui/Reveal";
import type { Design } from "@/lib/content";
import { HOME_DESIGN_LINKS } from "@/lib/site";

interface HomeDesignPageProps {
  label: string;
  path: string;
  title: ReactNode;
  intro: string;
  designs: ReadonlyArray<Design>;
  heroIndex?: number;
}

export function HomeDesignPage({ label, path, title, intro, designs, heroIndex = 0 }: HomeDesignPageProps) {
  const hero = designs[heroIndex];
  return (
    <>
      <PageHero
        eyebrow="Home designs"
        title={title}
        intro={intro}
        image={hero.src}
        imageAlt={hero.alt}
        crumbs={[{ name: label, path }]}
      >
        <p className="text-sm text-bone/60">
          <span className="font-display text-5xl text-bone">{String(designs.length).padStart(2, "0")}</span>
          <span className="ml-3 uppercase tracking-[0.2em]">designs</span>
        </p>
      </PageHero>

      <nav aria-label="Home design types" className="container-luxe pt-14">
        <ul className="flex flex-wrap gap-2">
          {HOME_DESIGN_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.href === path ? "page" : undefined}
                className={clsx(
                  "block rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                  l.href === path ? "border-ink bg-ink text-bone" : "border-ink/15 hover:border-ink",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="container-luxe py-14 lg:py-20">
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">
            Customised to suit <em className="text-bronze">your land.</em>
          </h2>
          <p className="max-w-xl leading-relaxed text-ink/65 lg:justify-self-end">
            We customise every design to suit your block and lifestyle. Choose from our extensive range of floor plans,
            facades and colour schemes — then make it your own.
          </p>
        </Reveal>
        <DesignGrid designs={designs} label={label} />
      </section>

      <CtaBanner
        eyebrow={`${label} homes`}
        title={
          <>
            Like what you see? Let&rsquo;s make it <em className="text-bronze-light">yours.</em>
          </>
        }
        image={hero.src}
      />
    </>
  );
}
