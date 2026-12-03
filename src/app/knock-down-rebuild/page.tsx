import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { KDR_APPROVAL_STEPS, KDR_BENEFITS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Knock Down Rebuild Sydney",
  description:
    "Love where you live? AMP Custom Homes knock down and rebuild on sloping, narrow and level blocks, handling plans, DA and CC approvals and Council lodgement for you.",
  path: "/knock-down-rebuild",
  image: "/images/site/kdr-after.jpg",
});

export default function KnockDownRebuildPage() {
  return (
    <>
      <PageHero
        eyebrow="Knock down rebuild"
        title={
          <>
            Stay where you love. <em className="text-bronze-light">Live</em> how you want.
          </>
        }
        intro="Get the best of both worlds — the address you know and a brand new home designed around your lifestyle."
        image="/images/site/framing.jpg"
        imageAlt="Timber wall frames rising on a new home site"
        crumbs={[{ name: "Knock Down Rebuild", path: "/knock-down-rebuild" }]}
      />

      <section className="container-luxe py-24 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Get the best"
              title={<>Every block. Every <em className="text-bronze">brief.</em></>}
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/65">
              <p>
                If you love where you live but your home needs repair or renovation to meet your lifestyle needs, we are
                here to help. We rebuild on all types of sites including sloping, narrow and level blocks.
              </p>
              <p>
                We customise designs — single or double storey homes to suit your land size. Choose from our extensive
                range of floor plans, facades and colour schemes.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10">
              <LinkButton href="/contact">Start your rebuild</LinkButton>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <ImageReveal className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src="/images/homes/modern-white.jpg" alt="Contemporary white home with glass balustrades" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.1} className="relative aspect-square overflow-hidden rounded-3xl">
              <Image src="/images/site/framing.jpg" alt="New home framing in progress" fill sizes="25vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.2} className="relative aspect-square overflow-hidden rounded-3xl">
              <Image src="/images/services/knock-rebuild.jpg" alt="Completed knock down rebuild home" fill sizes="25vw" className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-bone lg:py-32">
        <div className="container-luxe">
          <SectionHeading
            tone="light"
            eyebrow="Approvals, handled"
            title={<>DA &amp; CC, <em className="text-bronze-light">taken care of.</em></>}
            intro="We will undertake all necessary work required to submit and receive DA (Development Approval) and CC (Construction Certificate). This includes:"
            className="mb-14"
          />
          <ProcessSteps
            tone="dark"
            steps={[
              ...KDR_APPROVAL_STEPS,
              { title: "Demolition to rebuild", text: "From the demolition of the first brick all the way up to the reconstruction, we manage every stage for you." },
            ]}
          />
        </div>
      </section>

      <section className="container-luxe py-24 lg:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal>
            <BeforeAfter
              before={{ src: "/images/site/kdr-before.jpg", alt: "Run-down interior before a knock down rebuild" }}
              after={{ src: "/images/site/kdr-after.jpg", alt: "New contemporary home after a knock down rebuild" }}
            />
          </Reveal>
          <SectionHeading
            eyebrow="The transformation"
            title={<>From tired to <em className="text-bronze">timeless.</em></>}
            intro="Drag the slider to see what's possible. Something more beautiful, built in place of the old — ready for a new chapter of memories."
          />
        </div>
      </section>

      <section className="bg-stone py-24 lg:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Why rebuild" title={<>What are the <em className="text-bronze">benefits?</em></>} className="mb-14" />
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {KDR_BENEFITS.map((b, i) => (
              <li key={b.title} className="bg-bone">
                <Reveal delay={(i % 4) * 0.06} className="flex h-full min-h-64 flex-col justify-between gap-8 p-8">
                  <span className="text-xs tabular-nums tracking-[0.2em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-2xl leading-tight">{b.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-luxe py-24 lg:py-32">
        <Reveal>
          <VideoEmbed id={SITE.videos.knockDownRebuild} title="Reliable, committed, client-focused" poster="/images/site/kdr-after.jpg" />
        </Reveal>
      </section>

      <CtaBanner
        eyebrow="Knock down rebuild"
        title={<>Keep your address. Gain a <em className="text-bronze-light">new home.</em></>}
        image="/images/site/kdr-after.jpg"
      />
    </>
  );
}
