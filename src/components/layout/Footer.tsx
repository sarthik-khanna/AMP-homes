import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { LinkButton } from "@/components/ui/Button";
import { ADDRESS_LINE, QUICK_LINKS, SITE } from "@/lib/site";
import { SERVICES } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="container-luxe border-b border-bone/10 py-20 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-6 text-bronze-light">Start your build</p>
            <p className="font-display text-5xl leading-[1] sm:text-6xl lg:text-7xl">
              Let&rsquo;s build your <em className="text-bronze-light">future</em> today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <LinkButton href="/contact" variant="light">
              Get a free quote
            </LinkButton>
            <a
              href={SITE.phones[0].href}
              className="inline-flex items-center rounded-full border border-bone/30 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 hover:border-bone hover:bg-bone hover:text-ink"
            >
              {SITE.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      <div className="container-luxe grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
        <div className="space-y-6">
          <Logo tone="bone" className="h-14" />
          <p className="max-w-sm text-sm leading-relaxed text-bone/60">
            We are Sydney&rsquo;s premier builders, specialised in various types of residential construction.
          </p>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-bone/50">
              Sign up to get the latest updates
            </p>
            <NewsletterForm />
          </div>
        </div>

        <FooterColumn title="Quick links">
          {QUICK_LINKS.map((l) => (
            <li key={l.href}>
              <FooterLink href={l.href}>{l.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <FooterLink href={`/services#${s.slug}`}>{s.title}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Information">
          <li>
            <a href={`mailto:${SITE.email}`} className="text-bone/70 transition-colors hover:text-bronze-light">
              {SITE.email}
            </a>
          </li>
          <li className="text-bone/70">
            {SITE.address.street}, {SITE.address.suburb}
            <br />
            {SITE.address.state} {SITE.address.postcode}
          </li>
          {SITE.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="font-display text-2xl transition-colors hover:text-bronze-light">
                {p.display}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <SocialLinks />
          </li>
        </FooterColumn>
      </div>

      <div className="container-luxe flex flex-col gap-3 border-t border-bone/10 py-8 text-xs text-bone/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© AMP Custom Homes. All rights reserved.</p>
        <p>{ADDRESS_LINE}</p>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] leading-[0.75] text-bone/[0.03]"
      >
        AMP Homes
      </p>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-bone/50">{title}</p>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-bone/70 transition-colors hover:text-bronze-light">
      {children}
    </Link>
  );
}
