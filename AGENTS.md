# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Project Overview

FreeGo Tours — a travel agency website for tours in Aswan and Luxor, Egypt. Built with Next.js 16 (App Router), Sanity CMS, Tailwind CSS v4, and shadcn/ui components.

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` — run ESLint
- Package manager: **pnpm** (lockfile is `pnpm-lock.yaml`)

## Architecture

### Data Flow

All content is managed in Sanity CMS and fetched server-side:
- **Schemas** defined in `src/sanity/schemas/` (10 types: siteSettings, heroSection, aboutUs, partner, destination, category, package, insiderPick, discoverItem, testimonial)
- **GROQ queries** in `src/lib/sanity/queries.ts`
- **Typed fetch functions** in `src/lib/sanity/fetch.ts` — every fetcher catches errors and returns safe defaults (empty arrays or null)
- **Sanity client** in `src/lib/sanity/client.ts` — returns null if `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set (graceful degradation)

### Sanity Studio

Embedded at `/studio` route via `src/app/studio/[[...index]]/page.tsx`. Config in `sanity.config.ts`. Singletons: siteSettings, heroSection, aboutUs.

### Routes

- `/` — landing page (Server Component, `force-dynamic`). Fetches all content in parallel via `Promise.all`.
- `/packages/[slug]` — individual package detail
- `/destinations/[slug]` — packages filtered by destination
- `/categories/[slug]` — packages filtered by category
- `/studio` — Sanity Studio

### Component Organization

- `src/components/landing/` — landing page sections (hero, partners, about-us, where-to-go, discover, insider-picks, customer-reviews, banner, footer, fixed-ad, best-seller-drawer)
- `src/components/general/` — shared components (navbar, booking-form, pattern, circle-pattern)
- `src/components/ui/` — shadcn/ui primitives and custom UI (glare-card, wobble-card, expand-cards, parallax-floating, glowing-effect, logo-carousel, hero-gallery-scroll-animation, bento-grid)
- `src/data/index.tsx` — static nav items and fallback tourism menu data

### Styling

- Tailwind CSS v4 with `@tailwindcss/postcss`
- Two custom local fonts: Argent CF (`--font-argent-cf`) and McQueen Display (`--font-mcqueen`), loaded via `next/font/local` in root layout
- `tw-animate-css` for animation utilities

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json)

## Environment Variables

- `NEXT_PUBLIC_SANITY_PROJECT_ID` — Sanity project ID (required for CMS)
- `NEXT_PUBLIC_SANITY_DATASET` — Sanity dataset (defaults to "production")
- `SANITY_API_READ_TOKEN` — server-side Sanity read token
- `SANITY_API_WRITE_TOKEN` — server-only token for customer review submissions; grant only document creation access

## Key Patterns

- All page data fetching uses async Server Components with `.catch()` fallbacks for resilience
- Sanity image URLs are built via `src/lib/sanity/image.ts` using `@sanity/image-url`
- Rich text rendered with `@portabletext/react`
- Animations use `framer-motion`/`motion` extensively
- Carousel components use `embla-carousel-react` with `embla-carousel-auto-scroll`

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
