import { describe, expect, it } from "vitest";
import { ROUTES, legacyRedirects } from "@/lib/routes";
import { NAV, QUICK_LINKS } from "@/lib/site";
import { SERVICES } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

describe("legacy redirects", () => {
  const redirects = legacyRedirects();

  it("permanently redirects every old Webflow .html URL to its new clean route", () => {
    for (const legacy of ["index", "about", "services", "single-story", "double-story", "duplex", "knock-down-rebuild", "gallery", "finance", "contact"]) {
      const match = redirects.find((r) => r.source === `/${legacy}.html`);
      expect(match, legacy).toBeDefined();
      expect(match?.permanent).toBe(true);
    }
    expect(redirects.find((r) => r.source === "/index.html")?.destination).toBe("/");
  });

  it("never redirects a route to itself", () => {
    for (const r of redirects) expect(r.source).not.toBe(r.destination);
  });
});

describe("navigation integrity", () => {
  const paths = new Set<string>(ROUTES.map((r) => r.path));

  it("only links to pages that exist", () => {
    const hrefs = [...NAV.flatMap((n) => [n.href, ...(n.children?.map((c) => c.href) ?? [])]), ...QUICK_LINKS.map((l) => l.href)];
    for (const href of hrefs) expect(paths.has(href), href).toBe(true);
  });

  it("gives every service a unique anchor slug", () => {
    const slugs = SERVICES.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("pageMetadata", () => {
  it("sets canonical and social metadata", () => {
    const meta = pageMetadata({ title: "About", description: "d", path: "/about", image: "/a.jpg" });
    expect(meta.alternates?.canonical).toBe("/about");
    expect(meta.title).toBe("About");
    expect(meta.openGraph).toMatchObject({ title: "About | AMP Custom Homes", url: "/about", images: [{ url: "/a.jpg" }] });
  });

  it("does not repeat the brand in social titles", () => {
    const meta = pageMetadata({ title: "AMP Custom Homes | Builders", description: "d", path: "/" });
    expect(meta.openGraph?.title).toBe("AMP Custom Homes | Builders");
  });

  it("omits images when none are given", () => {
    const meta = pageMetadata({ title: "T", description: "d", path: "/" });
    expect(meta.openGraph).not.toHaveProperty("images");
  });
});
