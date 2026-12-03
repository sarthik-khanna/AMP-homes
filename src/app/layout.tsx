import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "AMP Custom Homes | Custom Home Builders Sydney",
    template: "%s | AMP Custom Homes",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "custom home builders Sydney",
    "knock down rebuild Sydney",
    "double storey homes",
    "single storey homes",
    "duplex builders",
    "house and land packages",
    "home renovations",
    "The Ponds builder",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE.name,
    url: SITE.url,
    title: "AMP Custom Homes | Custom Home Builders Sydney",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", site: "@AmpHomes" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#15130f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${instrument.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-bronze px-5 py-3 text-sm font-semibold text-bone transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
