import Image from "next/image";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Home Finance",
  description:
    "Need help with an initial deposit or a home loan? AMP Custom Homes' associates specialise in financial solutions for home buyers. Call to make an appointment.",
  path: "/finance",
  image: "/images/homes/double-weatherboard.jpg",
});

const SUPPORT = [
  {
    title: "Initial deposit",
    text: "Assistance organising the initial deposit for your new home.",
  },
  {
    title: "Home loans",
    text: "Introductions to associates who specialise in home loan solutions for buyers.",
  },
  {
    title: "The right solution",
    text: "With the right financial solution, you could own your new home too.",
  },
] as const;

export default function FinancePage() {
  return (
    <>
      <PageHero
        eyebrow="Finance"
        title={
          <>
            We may be able to <em className="text-bronze-light">help you.</em>
          </>
        }
        intro="Whether you need assistance in organising an initial deposit or a home loan, our associates specialise in providing financial solutions to home buyers just like you."
        image="/images/homes/double-weatherboard.jpg"
        imageAlt="Double storey weatherboard home with a white picket fence"
        crumbs={[{ name: "Finance", path: "/finance" }]}
      />

      <section className="container-luxe py-24 lg:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-3xl">
            <Image src="/images/homes/double-hamptons.jpg" alt="Hamptons style double storey family home" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </ImageReveal>
          <div>
            <SectionHeading
              eyebrow="AMP Custom Homes"
              title={<>Effective building <em className="text-bronze">solutions</em> — and finance to match.</>}
              intro="Talk to us at AMP Custom Homes and we'd be happy to discuss finance options with you."
            />
            <Reveal delay={0.1} className="mt-10 rounded-3xl bg-ink p-8 text-bone sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-light">Make an appointment</p>
              <p className="mt-3 font-display text-3xl">Call us to discuss your options</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {SITE.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="inline-flex items-center gap-3 rounded-full border border-bone/25 px-6 py-3 text-sm transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                  >
                    <Phone aria-hidden className="size-4" /> {p.display}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-stone py-24 lg:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="How we can help" title={<>Finance, made <em className="text-bronze">simpler.</em></>} className="mb-14" />
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-3">
            {SUPPORT.map((s, i) => (
              <li key={s.title} className="bg-bone">
                <Reveal delay={i * 0.08} className="flex h-full min-h-60 flex-col justify-between gap-10 p-8 lg:p-10">
                  <span className="font-display text-6xl text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-3xl">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink/50">
            AMP Custom Homes does not provide credit or financial advice. Finance options are discussed with our
            specialist associates.
          </p>
        </div>
      </section>

      <section className="container-luxe py-24 lg:py-32">
        <Reveal>
          <VideoEmbed id={SITE.videos.homes} title="Your new home, made possible" poster="/images/homes/double-classic.jpg" />
        </Reveal>
      </section>

      <CtaBanner title={<>Own your new home <em className="text-bronze-light">sooner.</em></>} image="/images/homes/double-classic.jpg" />
    </>
  );
}
