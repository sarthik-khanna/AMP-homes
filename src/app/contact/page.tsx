import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ADDRESS_LINE, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us — Get a Free Quote",
  description: `Call ${SITE.phones[0].display} or ${SITE.phones[1].display}, email ${SITE.email}, or visit us at ${ADDRESS_LINE}. Request a free quote from AMP Custom Homes.`,
  path: "/contact",
  image: "/images/homes/double-dusk.jpg",
});

const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS_LINE + ", Australia")}&z=15&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Call now or write a <em className="text-bronze-light">message.</em>
          </>
        }
        intro="We are available at your service to help you find the perfect solutions for your home."
        image="/images/homes/double-dusk.jpg"
        imageAlt="Double storey home with balcony lit at dusk"
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="container-luxe py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              <ContactItem icon={<Mail className="size-5" />} label="Email">
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-bronze">
                  {SITE.email}
                </a>
              </ContactItem>
              <ContactItem icon={<Phone className="size-5" />} label="Phone">
                {SITE.phones.map((p) => (
                  <a key={p.href} href={p.href} className="block transition-colors hover:text-bronze">
                    {p.display}
                  </a>
                ))}
              </ContactItem>
              <ContactItem icon={<MapPin className="size-5" />} label="Visit">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-bronze"
                >
                  {SITE.address.street}, {SITE.address.suburb}
                  <br />
                  {SITE.address.state} {SITE.address.postcode}
                </a>
              </ContactItem>
            </ul>
            <div className="mt-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">Follow us</p>
              <SocialLinks />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[2rem] bg-stone p-8 sm:p-12">
            <h2 className="text-4xl sm:text-5xl">
              Request a free <em className="text-bronze">quote.</em>
            </h2>
            <p className="mb-10 mt-4 text-ink/60">Tell us about your project and we&rsquo;ll be in touch shortly.</p>
            <EnquiryForm idPrefix="contact" />
          </Reveal>
        </div>
      </section>

      <section className="container-luxe pb-24 lg:pb-32">
        <Reveal className="overflow-hidden rounded-[2rem] border border-ink/10">
          <iframe
            title={`Map showing AMP Custom Homes at ${ADDRESS_LINE}`}
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[420px] w-full grayscale-[0.85] sepia-[0.15]"
          />
        </Reveal>
      </section>
    </>
  );
}

function ContactItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-6 py-8">
      <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-bone">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/50">{label}</p>
        <div className="mt-2 font-display text-2xl leading-snug">{children}</div>
      </div>
    </li>
  );
}
