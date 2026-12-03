import type { Metadata } from "next";

const BRAND = "AMP Custom Homes";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/** Builds per-page metadata with a canonical URL and matching Open Graph / Twitter cards. */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const images = image ? [{ url: image }] : undefined;
  const socialTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: BRAND,
      title: socialTitle,
      description,
      url: path,
      ...(images && { images }),
    },
    twitter: { title: socialTitle, description, ...(images && { images }) },
  };
}
