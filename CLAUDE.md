# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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
- **Schemas** defined in `src/sanity/schemas/` (13 types: siteSettings, heroSection, aboutUs, contactPage, partner, destination, category, package, insiderPick, discoverItem, testimonial, post, reviewSubmission)
- **GROQ queries** in `src/lib/sanity/queries.ts`
- **Typed fetch functions** in `src/lib/sanity/fetch.ts` — list fetchers catch errors and return safe defaults (empty arrays or null); slug fetchers (`get*BySlug`) throw on Sanity errors so ISR keeps the last good page instead of caching a 404
- **Sanity client** in `src/lib/sanity/client.ts` — returns null if `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set (graceful degradation)

### Sanity Studio

Embedded at `/studio` route via `src/app/studio/[[...index]]/page.tsx`. Config in `sanity.config.ts`. Singletons: siteSettings, heroSection, aboutUs.

### Routes

- All page routes live under `/[locale]` (`en`/`ar`, next-intl via `src/proxy.ts`).
- `/` — landing page (Server Component, `revalidate = 3600`, as on all content pages). Fetches all content in parallel via `Promise.all`.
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
- Fonts via `next/font/google` in `src/app/[locale]/layout.tsx`: Cormorant Garamond, Inter, Amiri and IBM Plex Sans Arabic
- `tw-animate-css` for animation utilities

### API routes

`/api/booking` (SMTP email, reCAPTCHA v2 checkbox verified server-side in `src/lib/recaptcha.ts`), `/api/views` (visitor view counter in Upstash Redis; shown by `ViewCounter` on package and blog pages), `/api/newsletter` (Brevo), `/api/reviews` (Sanity write), `/api/mcp` (read-only MCP), `/api/markdown` (Markdown for agents, same-origin only), `/api/health`. Rate limiting lives in `src/lib/rate-limit.ts` (per instance; add a Vercel Firewall rate-limit rule for real protection).

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json)

## Environment Variables

- `NEXT_PUBLIC_SANITY_PROJECT_ID` — Sanity project ID (required for CMS)
- `NEXT_PUBLIC_SANITY_DATASET` — Sanity dataset (defaults to "production")
- `SANITY_API_READ_TOKEN` — server-side Sanity read token
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` / `RECAPTCHA_SECRET_KEY` — reCAPTCHA v2 ("I'm not a robot" checkbox) keys. Without them, preview and dev use Google's test keys; production returns 503 on `/api/booking` if the secret is missing.
- `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) — Upstash Redis from the Vercel Marketplace, for view counts. Without them the counter is simply not shown. Preview and production use separate key prefixes.

## Key Patterns

- All page data fetching uses async Server Components with `.catch()` fallbacks for resilience
- Sanity image URLs are built via `src/lib/sanity/image.ts` using `@sanity/image-url`
- Rich text rendered with `@portabletext/react`
- Animations use `framer-motion`/`motion` extensively
- Carousel components use `embla-carousel-react` with `embla-carousel-auto-scroll`
