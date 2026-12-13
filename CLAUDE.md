@AGENTS.md

# Defiance Detailing

Marketing site for Defiance Detailing, a car detailing business in West Lothian, Scotland. Next.js
16 (App Router, Cache Components, React Compiler), Tailwind 4, Motion, Vitest. Fully static,
deployed on Vercel. It is also a showcase of React and Motion work, so motion quality matters as
much as SEO.

Conventions match F1 Race Replay (`../f1-race-replay`) and Money Manager
(`../Money-Manager-App/Money-Manager`) wherever Next.js allows.

## Function and hook arguments

- Up to two required arguments can be positional: `formatPrice(pence, currency)`.
- Anything more goes in one options object, and so does any argument that is optional, a boolean
  flag, or easy to swap with its neighbour: `getServices({ includeComingSoon })`,
  `useCompare(ref, { initial, keyboardStep })`.
- A subject plus its options counts as two: `serviceJsonLd(service, { url })`.
- Hooks and components with more than one input take a single object.
- Name the options type (`interface Options`) when it has more than a few fields or is shared.
- ESLint enforces the count with `@typescript-eslint/max-params` (max 2). Flags and optional
  arguments aren't linted, so keep them in the object by hand.

## Ternaries

- One ternary may sit inside another; a third level may not.
- Use a lookup object, a `switch`, a helper with early returns, or pull the inner choice into its
  own variable first.
- ESLint enforces it with a `no-restricted-syntax` selector in `eslint.config.mjs`.

## Structure

- `src/app` is the Next.js router: route files only (`page`, `layout`, `not-found`, `sitemap`,
  `robots`, `manifest`, `opengraph-image`, `icon`). Anything reusable moves out to
  `src/components`.
- One component per folder: `Name/Name.tsx` + `Name/index.ts` (`export * from './Name'`), grouped
  by feature (`components/home`, `components/services`, `components/layout`, `components/ui`),
  each group with a barrel. Constants and class strings go in their own `.ts` file beside the
  component.
- Logic lives in custom hooks (`src/hooks/useName/`) and pure helpers (`src/lib/<area>/`), not in
  component bodies. Only `export` what another file uses.
- Shared constants live in `src/constants`.
- The React Compiler is on: no `useMemo`, `useCallback` or `memo` for their own sake.
- Imports are relative inside a top-level `src` folder and use `~/` between them. Outside a
  component group, import from its barrel in one line; inside it, import siblings directly.
- Same feature, same name: one label for one action everywhere it appears ("Book a detail").

## Content

- All business copy and facts live in `src/content/`: `site.ts` (name, contact, area, socials),
  `services.ts`, `gallery.ts`, `faqs.ts`, `process.ts`. Components never hard-code a phone number,
  a price or a service name.
- Every service has a `status`: `active` (bookable), `coming-soon` (shown with a badge, no price
  or booking, `noindex` page), or `hidden` (gone from every page, the nav, the sitemap and the
  structured data). Read services only through `src/lib/services`, never by filtering the array
  inline, so one status change takes a service out everywhere.
- Never invent reviews, ratings, prices or job photos and present them as real. Placeholder
  imagery is labelled as such in `gallery.ts` until real before/after photos replace it.

## SEO

- Every route exports `metadata` or `generateMetadata` through `buildMetadata` in `src/lib/seo`:
  unique title and description, canonical URL, Open Graph and Twitter cards.
- Structured data (JSON-LD) comes from helpers in `src/lib/seo` and renders through the `JsonLd`
  component: `AutoWash` local business on every page, plus `Service`, `FAQPage` and
  `BreadcrumbList` where they apply. It must describe only what's visible on the page.
- One `<h1>` per page, headings in order, real text (not images of text) for anything worth
  ranking. Images have meaningful `alt` text or `alt=""` when decorative.
- `sitemap.ts` and `robots.ts` read from `src/lib/services`, so hidden services never appear.
- Keep it static: no route may turn dynamic. Check the build's route table.

## Server and client

- Components are Server Components by default. `'use client'` goes on the smallest leaf that needs
  state, effects, browser APIs or Motion (ESLint rejects it in a page or layout).
- The hero's headline and every page's main text render on the server, so the LCP never waits for
  JavaScript. Animations enhance text that is already there.
- Cache Components is on, and nothing reads request data, so every page prerenders into the static
  shell. Await `params` inside a `<Suspense>` boundary with a skeleton that matches the final
  layout (as the service and area pages do). Anything that would need `'use cache'` gets a
  `cacheLife`; content changes only on deploy, so cache it for long.
- No `Date.now()`, `Math.random()` or `new Date()` during render without `connection()` or
  `'use cache'`; the dev overlay flags it.
- Validate anything from outside (the contact form) with Zod on the server.

## Motion

- Import from `motion/react` in client components (`motion/react-client` for `motion.*`
  elements in a server component). ESLint rejects `framer-motion` and bare `motion` imports.
- Animate `transform`, `opacity`, `clip-path` and `filter` only; layout changes go through
  `layout` / `layoutId`.
- Exception: Motion's `pathLength` may draw SVG outlines (the emblem, the process line).
- The root wraps the app in `<MotionConfig reducedMotion="user">`; anything Motion doesn't
  cover (CSS keyframes, the hero canvas) checks `useReducedMotion` itself.
- Springs for things that move (`type: 'spring'`, set `bounce` and `visualDuration`), short
  ease-out tweens for fades. Entrances never use `ease-in`. Shared springs live in
  `~/constants/motion`.
- Per-frame work (the compare slider, the hero droplets) runs on motion values or
  `requestAnimationFrame`, never React state on every frame, and pauses when off screen.

## Styles

- One-off styling stays as Tailwind classes in the component. Variants shared between components
  are typed helpers beside them (`buttonVariants`), not new global CSS.
- Global CSS lives in the `src/styles` partials; the `client-side` skill says which holds what.
- Brand: black and graphite base, electric purple (`--color-brand` `#A000F5`) for graphics and
  large type, `--color-brand-soft` for small purple text (contrast), white and silver for
  contrast. Display type is Saira (wide, italic), body is Inter.

## UX

- UX comes first; effort and code simplicity come second.
- It must work at 375px (iPhone SE). Meaningful text wraps rather than ellipsis.
- Every interactive control is reachable and usable by keyboard with a visible focus ring.
- Calls to action are always one tap from a phone number or the booking form.

## Checks

- `npm run typecheck`, `npm run lint`, `npm run format:check`, `npx vitest run`, and
  `npm run build` before a PR (it validates prerendering and that every route stays static).
- `npm run dev` serves on port 3000. `npm run shots -- <shots.json>` takes screenshots of it (see
  `scripts/qa/shots.mts`).

## Feature workflow

`/feature <what to build>` runs plan/spec → build → QA, visual QA and code review → fixes →
screenshots → PR, stopping for the user's OK after the spec and before the PR. The main session
plans, builds and fixes, loading the `server-side` and `client-side` skills for each stage; only
the independent checks run as agents (`.claude/agents/`: code-reviewer, qa-tester, visual-qa).
Specs live in `docs/specs/<slug>.md`, and their screenshots in `docs/specs/<slug>/screenshots/`.
At the PR step the user is asked whether to keep the spec; the usual answer is delete, so specs
don't reach master.
