export const SITE = {
  name: "AMP Custom Homes",
  shortName: "AMP Homes",
  tagline: "Turning vision to value",
  url: "https://ampcustomhomes.com.au",
  description:
    "AMP Custom Homes is a Sydney based residential builder designing and constructing custom single storey, double storey and duplex homes, knock down rebuilds, renovations and house & land packages.",
  email: "info@ampcustomhomes.com.au",
  phones: [
    { display: "0411 575 298", href: "tel:0411575298" },
    { display: "0425 505 005", href: "tel:0425505005" },
  ],
  address: {
    street: "57 Beauchamp Dr",
    suburb: "The Ponds",
    state: "NSW",
    postcode: "2769",
    country: "AU",
  },
  social: {
    facebook: "https://www.facebook.com/ampcustomhomes.com.au",
    instagram: "https://www.instagram.com/amphomes/",
    twitter: "https://twitter.com/AmpHomes",
  },
  videos: {
    homes: "cSLAO7zxS2M",
    knockDownRebuild: "XHOmBV4js_E",
  },
} as const;

export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.suburb} ${SITE.address.state} ${SITE.address.postcode}`;

export type NavItem = {
  label: string;
  href: string;
  children?: ReadonlyArray<{ label: string; href: string; description: string }>;
};

export const HOME_DESIGN_LINKS = [
  { label: "Single Storey", href: "/single-story", description: "Effortless single-level living" },
  { label: "Double Storey", href: "/double-story", description: "Space to grow, upstairs and down" },
  { label: "Duplex", href: "/duplex", description: "Dual living and investment builds" },
] as const;

export const NAV: ReadonlyArray<NavItem> = [
  { label: "About", href: "/about" },
  { label: "Home Designs", href: "/single-story", children: HOME_DESIGN_LINKS },
  { label: "Services", href: "/services" },
  { label: "Knock Down Rebuild", href: "/knock-down-rebuild" },
  { label: "Projects", href: "/gallery" },
  { label: "Finance", href: "/finance" },
  { label: "Contact", href: "/contact" },
];

export const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "Single Storey", href: "/single-story" },
  { label: "Double Storey", href: "/double-story" },
  { label: "Duplex", href: "/duplex" },
  { label: "Knock Down Rebuild", href: "/knock-down-rebuild" },
  { label: "Finance", href: "/finance" },
  { label: "Projects", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
