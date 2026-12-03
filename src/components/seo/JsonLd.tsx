import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/content";

type Json = Record<string, unknown>;

/** Serialises structured data safely (prevents `</script>` breakouts). */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationJsonLd: Json = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  slogan: SITE.tagline,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/images/brand/logo-ink.png`,
  image: `${SITE.url}/opengraph-image.jpg`,
  email: SITE.email,
  // "tel:0411575298" -> "+61411575298"
  telephone: SITE.phones.map((p) => p.href.replace("tel:0", "+61")),
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.suburb,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postcode,
    addressCountry: SITE.address.country,
  },
  areaServed: { "@type": "City", name: "Sydney" },
  sameAs: Object.values(SITE.social),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Building services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${SITE.url}/services#${s.slug}` },
    })),
  },
};

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
