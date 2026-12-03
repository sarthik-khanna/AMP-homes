/** Every public page. Used for the sitemap and for legacy `.html` redirects. */
export const ROUTES = [
  { path: "/", legacy: "index", priority: 1 },
  { path: "/about", legacy: "about", priority: 0.8 },
  { path: "/services", legacy: "services", priority: 0.9 },
  { path: "/single-story", legacy: "single-story", priority: 0.8 },
  { path: "/double-story", legacy: "double-story", priority: 0.8 },
  { path: "/duplex", legacy: "duplex", priority: 0.8 },
  { path: "/knock-down-rebuild", legacy: "knock-down-rebuild", priority: 0.9 },
  { path: "/gallery", legacy: "gallery", priority: 0.7 },
  { path: "/finance", legacy: "finance", priority: 0.6 },
  { path: "/contact", legacy: "contact", priority: 0.9 },
] as const;

export interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

export function legacyRedirects(): Redirect[] {
  return [
    ...ROUTES.map((r) => ({ source: `/${r.legacy}.html`, destination: r.path, permanent: true })),
    { source: "/projects", destination: "/gallery", permanent: true },
    { source: "/home", destination: "/", permanent: true },
  ];
}
