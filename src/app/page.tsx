import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { Marquee } from "@/components/sections/Marquee";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { DesignTabs } from "@/components/sections/DesignTabs";
import { ParallaxBand } from "@/components/sections/ParallaxBand";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { Faq } from "@/components/sections/Faq";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { CORE_VALUES, EXPERTISE, GALLERY, KDR_APPROVAL_STEPS, KDR_BENEFITS, VALUES } from "@/lib/content";
import { ADDRESS_LINE, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "AMP Custom Homes | Custom Home Builders Sydney",
    description: SITE.description,
    path: "/",
  }),
  title: { absolute: "AMP Custom Homes | Custom Home Builders Sydney" },
};

const PROCESS = [
  ...KDR_APPROVAL_STEPS,
  {
    title: "Build & handover",
    text: "Our experienced team manages construction with efficient scheduling, delivering your home on time and within budget.",
  },
];

export default function HomePage() {
  const recent = GALLERY.filter((_, i) => [0, 3, 6, 9, 12, 14].includes(i));

  return (
    <>
      <HomeHero />

      {/* Intro statement + values */}
      <section id="intro" className="container-luxe py-24 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow mb-8 text-bronze">About AMP Custom Homes</p>
            </Reveal>
            <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src="/images/site/structure.jpg" alt="Architectural render of a home under construction with scaffolding" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </ImageReveal>
          </div>
          <div className="flex flex-col justify-between gap-16">
            <Reveal>
              <h2 className="text-4xl leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
                A Sydney residential builder with a name that you can <em className="text-bronze">bank upon.</em>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/65">
                We design and construct unique, quality homes with a team of highly talented and experienced professional
                trades people — transforming your dream home into a memorable reality, delivered on time.
              </p>
              <div className="mt-10">
                <TextLink href="/about">Our story</TextLink>
              </div>
            </Reveal>
            <dl className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2">
              {VALUES.map((v, i) => (
                <div key={v.title} className="bg-bone">
                  <Reveal delay={i * 0.08} className="h-full p-8">
                    <span className="text-xs tabular-nums tracking-[0.2em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <dt className="mt-6 font-display text-3xl">{v.title}</dt>
                    <dd className="mt-3 text-sm leading-relaxed text-ink/60">{v.text}</dd>
                  </Reveal>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Marquee items={["Single Storey", "Double Storey", "Duplex", "Knock Down Rebuild", "Renovations", "House & Land", "Subdivision"]} />

      {/* Services */}
      <section className="container-luxe py-24 lg:py-36">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Effective building solutions"
            title={
              <>
                Bigger &amp; stronger <em className="text-bronze">projects.</em>
              </>
            }
            intro="We are professionals with real experience in construction, offering a complete range of services — from pre-construction and approvals to building new homes and renovations."
          />
          <Reveal>
            <LinkButton href="/services" variant="outline">
              All services
            </LinkButton>
          </Reveal>
        </div>
        <ServicesShowcase />
      </section>

      {/* Home designs */}
      <section className="bg-ink py-24 text-bone lg:py-36">
        <div className="container-luxe">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
            <SectionHeading
              tone="light"
              eyebrow="Home designs"
              title={
                <>
                  You want it, <em className="text-bronze-light">we construct it.</em>
                </>
              }
            />
            <Reveal className="grid gap-6 sm:grid-cols-3 lg:justify-self-end">
              {EXPERTISE.map((e) => (
                <div key={e.title} className="border-t border-bone/15 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-light">{e.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/60">{e.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <DesignTabs />
        </div>
      </section>

      {/* Values band */}
      <ParallaxBand image="/images/site/interior.jpg" alt="Light-filled modern kitchen and dining interior">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-8 text-bronze-light">Our values</p>
          <p className="font-display text-5xl leading-[1] sm:text-6xl lg:text-8xl">
            Build. That&rsquo;s how we&rsquo;d like the world <em className="text-bronze-light">to be.</em>
          </p>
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

      {/* Knock down rebuild */}
      <section className="container-luxe py-24 lg:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <BeforeAfter
              before={{ src: "/images/site/kdr-before.jpg", alt: "Run-down interior before a knock down rebuild" }}
              after={{ src: "/images/site/kdr-after.jpg", alt: "New contemporary home after a knock down rebuild" }}
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Knock down rebuild"
              title={
                <>
                  Love where you live. <em className="text-bronze">Rebuild</em> how you live.
                </>
              }
              intro="If you love where you live but your home needs repair or renovation to meet your lifestyle needs, we're here to help — on sloping, narrow and level blocks alike."
            />
            <Reveal delay={0.1}>
              <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {KDR_BENEFITS.slice(0, 6).map((b) => (
                  <li key={b.title} className="flex items-start gap-3 border-t border-ink/10 pt-4 text-sm">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-bronze" />
                    {b.title}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <LinkButton href="/knock-down-rebuild">Explore knock down rebuild</LinkButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-stone py-24 lg:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                From plans to <em className="text-bronze">handover.</em>
              </>
            }
            intro="We undertake all necessary work to submit and receive your DA (Development Approval) and CC (Construction Certificate), so your build can begin with confidence."
            className="mb-14"
          />
          <ProcessSteps steps={PROCESS} />
        </div>
      </section>

      {/* Recent projects */}
      <section className="py-24 lg:py-36">
        <div className="container-luxe mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our recent projects"
            title={
              <>
                On site across <em className="text-bronze">Sydney.</em>
              </>
            }
            intro="Real progress from our builds in Box Hill, Campbelltown, Colebee and Hebersham."
          />
          <Reveal>
            <LinkButton href="/gallery" variant="outline">
              View all projects
            </LinkButton>
          </Reveal>
        </div>
        <div className="container-luxe">
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-12 lg:scroll-px-12 lg:px-12 [scrollbar-width:thin]">
            {recent.map((p, i) => (
              <li key={p.src} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
                <Reveal delay={i * 0.06}>
                  <Link href="/gallery" className="group block">
                    <span className="relative block aspect-[4/5] overflow-hidden rounded-3xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
                    </span>
                    <span className="mt-4 flex items-center justify-between">
                      <span>
                        <span className="block text-xs uppercase tracking-[0.2em] text-ink/50">House construction</span>
                        <span className="font-display text-2xl">{p.suburb}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Video */}
      <section className="container-luxe pb-24 lg:pb-36">
        <Reveal>
          <VideoEmbed id={SITE.videos.homes} title="See AMP Custom Homes at work" poster="/images/homes/modern-gable.jpg" />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/10 bg-bone py-24 lg:py-36">
        <div className="container-luxe grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                Good to <em className="text-bronze">know.</em>
              </>
            }
            intro={
              <>
                Can&rsquo;t find what you&rsquo;re looking for?{" "}
                <Link href="/contact" className="text-ink underline decoration-bronze underline-offset-4">
                  Get in touch
                </Link>
                .
              </>
            }
          />
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="relative isolate overflow-hidden bg-ink py-24 text-bone lg:py-36">
        <Image src="/images/site/blueprint-bricks.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-15" />
        <div className="container-luxe grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionHeading
              tone="light"
              eyebrow="Request a free quote"
              title={
                <>
                  Tell us about your <em className="text-bronze-light">dream home.</em>
                </>
              }
              intro="Home and land packages are available at AMP Custom Homes. Tell us about your project and we'll be in touch."
            />
            <Reveal delay={0.1}>
              <ul className="mt-12 space-y-5 text-bone/75">
                {SITE.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="flex items-center gap-4 transition-colors hover:text-bone">
                      <Phone aria-hidden className="size-4 text-bronze-light" /> {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 transition-colors hover:text-bone">
                    <Mail aria-hidden className="size-4 text-bronze-light" /> {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <MapPin aria-hidden className="size-4 text-bronze-light" /> {ADDRESS_LINE}
                </li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="rounded-[2rem] border border-bone/10 bg-ink-soft/80 p-8 backdrop-blur sm:p-12">
            <EnquiryForm tone="dark" idPrefix="home-quote" defaultSubject="Free quote request" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
