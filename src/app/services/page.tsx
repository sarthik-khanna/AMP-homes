import Image from "next/image";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { SERVICES } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Building Services",
  description:
    "New homes, unit development, knock down rebuild, home renovations, house & land, civil works, pre-construction services and subdivision — AMP Custom Homes, Sydney.",
  path: "/services",
  image: "/images/services/new-homes.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Effective building <em className="text-bronze-light">solutions.</em>
          </>
        }
        intro="From preliminary designs and approvals through to construction, civil works and subdivision — one experienced team for every stage of your project."
        image="/images/homes/double-stone.jpg"
        imageAlt="Modern double storey home with a stone feature wall"
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <nav aria-label="Services" className="sticky top-0 z-30 border-b border-ink/10 bg-bone/90 backdrop-blur-xl">
        <ul className="container-luxe flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="block rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-bone"
              >
                <span className="mr-2 text-bronze">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-luxe">
        {SERVICES.map((service, i) => {
          const flip = i % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid scroll-mt-24 items-center gap-12 border-b border-ink/10 py-20 last:border-0 lg:grid-cols-2 lg:gap-24 lg:py-28"
            >
              <ImageReveal
                className={clsx("relative aspect-[4/5] w-full overflow-hidden rounded-3xl lg:max-w-xl", flip && "lg:order-2 lg:justify-self-end")}
              >
                <Image src={service.image} alt={`${service.title} by AMP Custom Homes`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </ImageReveal>
              <Reveal>
                <p className="eyebrow mb-6 text-bronze">Service {String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${service.slug}-title`} className="text-5xl leading-[1] sm:text-6xl">
                  {service.title}
                </h2>
                <p className="mt-6 font-display text-2xl leading-snug text-ink/80">{service.summary}</p>
                <div className="mt-8 space-y-5 leading-relaxed text-ink/65">
                  {service.body.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
                <div className="mt-10">
                  <TextLink href="/contact">Enquire about {service.title.toLowerCase()}</TextLink>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      <CtaBanner title={<>Tell us what you&rsquo;d like to <em className="text-bronze-light">build.</em></>} />
    </>
  );
}
