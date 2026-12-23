# Defiance Detailing

Marketing site for Defiance Detailing, a mobile car detailing and valeting business based in
Livingston, West Lothian. It's built to rank in local search and to show off careful React and
Motion work, and every page is prerendered as static HTML.

> **Portfolio demo.** The business isn't trading yet. The phone number is Ofcom's reserved
> example number, every photo is a labelled Unsplash placeholder, the contact form runs in demo
> mode, and every page is `noindex` until launch.

![Home page hero: "Mobile car detailing in Livingston & West Lothian" beside the chrome D emblem, with water beads on purple paint](docs/screenshots/home.jpg)

## Screenshots

| Before and after showcase                                                                                        | Service area map                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| ![Before and after compare slider on a Range Rover, with a list of jobs beside it](docs/screenshots/results.jpg) | ![Radar-style map of the towns covered around Livingston, with the list of towns](docs/screenshots/area-map.jpg) |

| Maintenance Plan                                                                           | Town page                                                                                                 |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| ![Maintenance Plan service page with price, duration and photo](docs/screenshots/plan.jpg) | ![Linlithgow area page with local notes, postcode and distance from base](docs/screenshots/area-page.jpg) |

| Gallery, filtered to interiors                                                                 |
| ---------------------------------------------------------------------------------------------- |
| ![Gallery of before and after sliders filtered to interior jobs](docs/screenshots/gallery.jpg) |

**At 375px (iPhone SE)**

![Home, Full Valet and contact pages side by side on a small phone](docs/screenshots/mobile.jpg)

## What's in it

**Pages**

- **Home:** hero, services, before/after showcase, process timeline, service area map, FAQs
  and booking call to action
- **Services:** every service with a comparison table, plus a page for each service. Each service
  has a status: `active` (bookable), `coming-soon` (shown with a badge, `noindex`, can't be
  booked) or `hidden` (gone from every page, the nav, the sitemap and the structured data).
- **Maintenance Plan:** weekly to 4-weekly schedules, priced per visit
- **Areas:** an overview and a page for each of six towns, with genuinely local notes, postcode,
  distance and direction from base, town FAQs and links to the nearest towns
- **Gallery:** before/after sliders, filterable by exterior and interior
- **About, contact, privacy and 404**

**Motion**

- Water beads form on the hero's "paint" and now and then one runs down it. They're drawn on a
  canvas with `requestAnimationFrame`, and pause when the hero is off screen.
- The emblem wipes in from the tail of its swoosh, with a sheen across the metal and a glint.
- The before/after sliders run on motion values, not React state, and work with the keyboard.
- The process timeline draws its line as you scroll, and each step lights up as the line
  reaches it.
- The area map sweeps like a radar and steps through the towns on its own. Pointing at a town in
  the list finds it on the map.
- Also: a header that hides on scroll down and returns on a deliberate scroll up, section
  reveals, the gallery filter's sliding pill (`layoutId`), and the contact form's thank-you.
- Everything respects `prefers-reduced-motion`. Movement uses only `transform`, `opacity`,
  `clip-path` and `filter` (plus `pathLength` to draw SVG outlines), so it stays smooth.

**SEO**

- Unique title, description, canonical URL, Open Graph and Twitter card on every route, from one
  `buildMetadata` helper
- JSON-LD: an `AutoWash` local business on every page, plus `Service`, `FAQPage` and
  `BreadcrumbList` where they apply, describing only what the page shows
- Generated sitemap, robots, Open Graph image (`next/og`) and icons
- The business has no public address (drop-offs get it when a booking is confirmed), so it's
  described as a service-area business

**Contact form**

- A Server Action validates every field with Zod. It works as a plain form before JavaScript
  loads, has a honeypot for bots, and limits how many enquiries one visitor can send. The limit is
  counted per server instance, so add a Vercel firewall rule if spam becomes a real problem.
- Coming-soon services can't be chosen. A service page's "Book" link preselects its service.
- Enquiries are emailed through Resend once it's configured. Until then the form shows its
  thank-you, marked as a demo.

## Tech

| Area      | Stack                                                                  |
| --------- | ---------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components, React Compiler), React 19    |
| Styling   | Tailwind CSS 4, with design tokens in `src/styles/tokens.css`          |
| Motion    | Motion (`motion/react`), CSS keyframes for anything that plays on load |
| Forms     | Server Actions, Zod                                                    |
| Testing   | Vitest unit tests, Playwright screenshots for visual QA                |
| Quality   | TypeScript, ESLint, Prettier (with Tailwind class sorting)             |
| Hosting   | Vercel                                                                 |

## Getting started

You need Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

| Script                         | What it does                                                 |
| ------------------------------ | ------------------------------------------------------------ |
| `npm run dev`                  | Development server on port 3000                              |
| `npm run build`                | Production build; check that every route is static (○)       |
| `npm run start`                | Serve the production build                                   |
| `npx vitest run`               | Unit tests                                                   |
| `npm run typecheck`            | Generate route types and run TypeScript                      |
| `npm run lint`                 | ESLint                                                       |
| `npm run format:check`         | Prettier                                                     |
| `npm run shots -- <list.json>` | Screenshots of a running server (see `scripts/qa/shots.mts`) |

## Environment variables

None are needed to run the demo. At launch, set these in Vercel:

| Variable                     | Purpose                                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`       | The real domain, for canonical URLs, the sitemap and structured data. Falls back to the Vercel production URL. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` lets search engines index the site. Anything else keeps every page `noindex`.                           |
| `RESEND_API_KEY`             | Resend API key for enquiry emails                                                                              |
| `CONTACT_TO_EMAIL`           | Where enquiries are sent                                                                                       |
| `CONTACT_FROM_EMAIL`         | Sender, on a domain verified in Resend, e.g. `Defiance Detailing <enquiries@example.co.uk>`                    |

## Project layout

```text
src/
  app/          Routes only: pages, layouts, sitemap, robots, manifest, OG image, icons
  components/   One component per folder, grouped by feature (home, services, areas, contact, ui, ...)
  content/      Every business fact and piece of copy: site details, services, areas, FAQs, gallery
  hooks/        Custom hooks (droplet canvas, compare slider, auto-cycling, ...)
  lib/          Pure helpers: services, area maths, contact validation, SEO metadata and JSON-LD
  styles/       Tailwind entry, design tokens, base styles, utilities and motion
scripts/
  brand/        Emblem tracing and icon generation
  gallery/      Builds placeholder before/after pairs from one photo
  qa/           Screenshot runner
```

Components never hard-code a price, phone number or service name; they read `src/content`, and
services are only ever read through `src/lib/services`, so one status change updates every page,
the sitemap and the structured data. The full conventions are in [CLAUDE.md](CLAUDE.md).

## Credits

Placeholder photos are from [Unsplash](https://unsplash.com) under the Unsplash Licence. The
"before" images are the same photos, dulled and hazed by `scripts/gallery/befores.mts`. They'll
be replaced with photos of real jobs before launch.
