---
name: server-side
description: How to build the server side of Defiance Detailing (content in src/content, service status helpers, metadata, JSON-LD, sitemap and robots, OG images, generateStaticParams, Server Actions with Zod validation). Use before writing or changing any of these, in a /feature stage marked server or in a one-off fix.
---

# Server side

CLAUDE.md has the rules (content, SEO, server and client); this covers how the server side is
built here. Where a skill's advice disagrees with CLAUDE.md, CLAUDE.md wins.

## Docs and skills

- Read the page in `node_modules/next/dist/docs/` for every Next.js API you touch (`metadata`,
  `generateMetadata`, `generateStaticParams`, `sitemap`, `robots`, `opengraph-image`, Server
  Actions, `route.ts`).
- Load `vitest` for test work and `vercel-react-best-practices` for anything on the render path.
- Load `next-cache-components-optimizer` when a stage adds a route, moves a `<Suspense>`
  boundary, or the build's route table shows a route turned dynamic or its static shell shrank.
  It adds `@next/playwright` `instant()` tests that stay in the repo: if the repo has none yet,
  ask the user before setting them up.
- Load `next-performance` first when the user says something is slow, or you can't tell which side
  the slowness is on; it routes to `next-bundle-optimizer` or `next-cache-components-optimizer`.

## How it's built

- Helpers (metadata, JSON-LD, service filters, form validation) are pure functions under
  `src/lib/<area>/`, unit-tested next to the code.
- Shape content for what the component shows, typed in one place, so the client side gets clean
  props.
- Edit source files with Edit/Write, not PowerShell: `Set-Content` can garble non-ASCII text.

## Done when

`npm run typecheck`, `npm run lint`, `npm run format:check` (run `npm run format` if it fails)
and `npx vitest run` pass, and `npm run build` passes with every route still static. Note each
touched route's title and the JSON-LD it emits: the PR body's Rendering and SEO section needs it.
