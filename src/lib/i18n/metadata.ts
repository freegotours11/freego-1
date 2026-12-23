import type { Metadata } from "next"
import { SITE_NAME, SITE_URL } from "@/lib/agent/site"
import { INDEXABLE_LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/routing"

/** Duplicate listings that should defer to a primary page (slug -> primary slug). Empty: every package is its own program. */
export const CANONICAL_PACKAGE_SLUG: Record<string, string> = {}

export function localizedAlternates(locale: string, pathname: string): Metadata["alternates"] {
  const path = pathname === "/" ? "" : pathname

  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(INDEXABLE_LOCALES.map((l) => [l, `/${l}${path}`])),
      "x-default": `/en${path}`,
    },
  }
}

/** Trims long CMS text to a search-snippet friendly length, on a word boundary. */
export function metaDescription(text?: string, max = 160) {
  const clean = text?.replace(/\s+/g, " ").trim()
  if (!clean) return undefined
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(" ")
  return `${lastSpace > 0 ? cut.slice(0, lastSpace) : cut}…`
}

/**
 * Full metadata for a page. Next.js replaces (not deep-merges) `openGraph` and
 * `twitter`, so every page has to repeat siteName, locale, card and image.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  imageAlt,
  canonicalPath,
}: {
  locale: string
  path: string
  title: string
  description?: string
  image?: string
  imageAlt?: string
  /** Path the canonical/hreflang should point at when this page duplicates another. */
  canonicalPath?: string
}): Metadata {
  const summary = metaDescription(description)
  const src = image || "/social-share.jpg"
  // The default share image is 1200x630; declaring it lets crawlers render the card without probing.
  // urlForOg crops CMS photos to 1200x630 too.
  const size = !image || /[?&]w=1200&h=630/.test(image) ? { width: 1200, height: 630 } : {}
  return {
    alternates: localizedAlternates(locale, canonicalPath ?? path),
    title,
    ...(summary ? { description: summary } : {}),
    openGraph: {
      siteName: SITE_NAME,
      locale: LOCALE_LABELS[locale as Locale]?.og ?? "en_US",
      type: "website",
      url: `/${locale}${path === "/" ? "" : path}`,
      title,
      ...(summary ? { description: summary } : {}),
      images: [{ url: src, ...size, alt: imageAlt || title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      ...(summary ? { description: summary } : {}),
      images: [src],
    },
  }
}

/** schema.org BreadcrumbList for a localized trail, e.g. Home > Destination > Tour. */
export function breadcrumbJsonLd(locale: string, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${item.path === "/" ? "" : item.path}`,
    })),
  }
}
