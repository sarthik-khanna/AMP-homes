# AMP Custom Homes — website

Redesign of [ampcustomhomes.com.au](https://ampcustomhomes.com.au) built with Next.js 16 (App Router, Cache Components),
React 19, Tailwind CSS 4 and Motion.

## Getting started

```bash
npm install
cp .env.example .env.local   # add SMTP credentials so the forms can send email
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm test` | Unit tests (Vitest) |
| `npm run test:coverage` | Unit tests with coverage |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |

## Pages

| Route | Legacy URL (301/308 redirected) |
| --- | --- |
| `/` | `/index.html` |
| `/about` | `/about.html` |
| `/services` (anchors per service, e.g. `#knock-down-rebuild`) | `/services.html` |
| `/single-story`, `/double-story`, `/duplex` | `*.html` |
| `/knock-down-rebuild` | `/knock-down-rebuild.html` |
| `/gallery` (labelled "Projects"; `/projects` redirects here) | `/gallery.html` |
| `/finance` | `/finance.html` |
| `/contact` | `/contact.html` |

Every page is statically prerendered. SEO: per-page titles, descriptions and canonical URLs, Open Graph/Twitter cards,
`sitemap.xml`, `robots.txt`, and JSON-LD (`HomeAndConstructionBusiness`, breadcrumbs, FAQ).

## Project structure

```
src/
  app/                 routes, server actions (actions.ts), sitemap, robots, icons, OG image
  components/
    layout/            Header (sticky, mega dropdown, mobile menu), Footer
    sections/          Page hero, home hero slideshow, services showcase, design tabs,
                       before/after slider, parallax band, process, FAQ, video, CTA
    gallery/           Project gallery with suburb filter, design grid, lightbox
    forms/             Enquiry form and newsletter form (React 19 useActionState)
    ui/                Buttons, reveal animations, logo, icons
  lib/
    site.ts            Company details, navigation
    content.ts         All page copy, services, designs and gallery data
    enquiry.ts         Form validation (zod), email rendering, rate limiting
    mailer.ts          SMTP sending (server only)
public/images/         Photography from the original site, organised by type
```

To edit copy, phone numbers, services or gallery images, change `src/lib/site.ts` and `src/lib/content.ts`.

## Contact forms

The old site sent email from the browser through SMTP.js, with its credential token exposed in public JavaScript.
The forms now post to a Next.js Server Action which validates input, blocks bots with a honeypot, applies a simple
per-IP rate limit, escapes all user content, and sends via your SMTP server using the environment variables in
`.env.example`. The rate limiter is in-memory, so on multi-instance hosting it applies per instance.

## Content notes

Placeholder copy left over from the original Webflow template was not carried over: lorem ipsum text, the demo team
members ("Kevin Smith", "Brace Johnson"), sample testimonials, sample statistics (e.g. "8400 projects"), demo
news posts, and loan details referencing India. Add real testimonials, team profiles and project stats to
`src/lib/content.ts` when they're available.
