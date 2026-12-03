import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ParallaxBand } from "@/components/sections/ParallaxBand";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { CORE_VALUES, SERVICES, VALUES } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "AMP Homes is a Sydney based residential construction company designing and constructing unique, quality homes with a team of highly talented and experienced trades people.",
  path: "/about",
  image: "/images/site/structure.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            We&rsquo;re a leading <em className="text-bronze-light">builder</em> in Australia.
          </>
        }
        intro="AMP Homes is a Sydney based residential construction company with a name that you can bank upon."
        image="/images/site/structure.jpg"
        imageAlt="Architectural render of a house frame with scaffolding"
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="container-luxe py-24 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow mb-8 text-bronze">Our story</p>
            <p className="font-display text-3xl leading-[1.2] sm:text-4xl lg:text-[2.75rem]">
              The company designs and constructs unique and quality homes for its valued customers. We possess a team of
              highly talented and experienced professional trades people.
            </p>
            <div className="mt-10 grid gap-6 text-lg leading-relaxed text-ink/65 sm:grid-cols-2">
              <p>
                Our organisation has the potential to transform your dream home into a memorable reality. We provide a
                varied range of designs to our customers for the final selection.
              </p>
              <p>
                Delivering the best quality homes to our customers on time is our main forte — from the first plans and
                approvals right through to handover.
              </p>
            </div>
          </Reveal>
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:mt-24">
            <Image
              src="/images/site/builder-plans.jpg"
              alt="Builder reviewing house plans beside a home design model"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>

      <section className="bg-stone py-24 lg:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Why AMP" title={<>What we stand <em className="text-bronze">for.</em></>} className="mb-14" />
          <div className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <div key={v.title} className="bg-bone">
                <Reveal delay={i * 0.08} className="h-full p-8 lg:p-10">
                  <span className="font-display text-6xl text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-12 text-3xl">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">{v.text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxBand image="/images/site/interior.jpg" alt="Modern kitchen interior with timber joinery">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-8 text-bronze-light">Our key values</p>
          <h2 className="text-5xl leading-[1] sm:text-6xl lg:text-8xl">
            Build. That&rsquo;s how we&rsquo;d like the world <em className="text-bronze-light">to be.</em>
          </h2>
          <ul className="mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
            {CORE_VALUES.map((v) => (
              <li key={v} className="flex items-center gap-4 border-t border-bone/20 pt-4 text-bone/80">
                <span aria-hidden className="size-1.5 rotate-45 bg-bronze-light" />
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
      </ParallaxBand>

      <section className="container-luxe py-24 lg:py-36">
        <SectionHeading
          eyebrow="What we do"
          title={<>Every stage of your <em className="text-bronze">build.</em></>}
          className="mb-14"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 4) * 0.06}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full min-h-56 flex-col justify-between rounded-3xl border border-ink/10 p-7 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-bone"
                >
                  <span className="flex items-start justify-between">
                    <span className="text-xs tabular-nums tracking-[0.2em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <ArrowUpRight aria-hidden className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                  <span>
                    <span className="block font-display text-3xl">{s.title}</span>
                    <span className="mt-2 block text-sm text-current/60 opacity-70">{s.summary}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner title={<>Ready to turn your vision into <em className="text-bronze-light">value?</em></>} />
    </>
  );
}
