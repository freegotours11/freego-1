import type { MetadataRoute } from "next"
import {
  getCategories,
  getDestinations,
  getPackages,
  getPosts,
} from "@/lib/sanity/fetch"
import { INDEXABLE_LOCALES, routing } from "@/i18n/routing"
import { CANONICAL_PACKAGE_SLUG } from "@/lib/i18n/metadata"
import { isEmptyListing } from "@/lib/listings"
import { DESTINATION_SUPERSEDED_BY_CATEGORY } from "@/lib/superseded-listings"

const BASE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com").replace(
  /\/+$/,
  "",
)

function sitemapDate(value?: string): Date | undefined {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

export const revalidate = 3600

/** Adds hreflang alternates so search engines pair the English and Arabic URLs. */
function withAlternates(entry: MetadataRoute.Sitemap[number]): MetadataRoute.Sitemap[number] {
  const path = entry.url.slice(BASE.length).replace(/^\/[^/]+/, "")
  return {
    ...entry,
    alternates: {
      languages: {
        ...Object.fromEntries(INDEXABLE_LOCALES.map((l) => [l, `${BASE}/${l}${path}`])),
        "x-default": `${BASE}/${routing.defaultLocale}${path}`,
      },
    },
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, categories, packages, posts] = await Promise.all([
    getDestinations().catch(() => []),
    getCategories().catch(() => []),
    getPackages().catch(() => []),
    getPosts().catch(() => []),
  ])

  const statics: MetadataRoute.Sitemap = INDEXABLE_LOCALES.flatMap((locale) => {
    const root = `${BASE}/${locale}`
    return [
      { url: root, changeFrequency: "daily" as const, priority: 1.0 },
      { url: `${root}/destinations`, changeFrequency: "weekly" as const, priority: 0.9 },
      { url: `${root}/experiences`, changeFrequency: "weekly" as const, priority: 0.9 },
      { url: `${root}/blog`, changeFrequency: "weekly" as const, priority: 0.8 },
      { url: `${root}/plan-your-trip`, changeFrequency: "monthly" as const, priority: 0.7 },
      { url: `${root}/reviews`, changeFrequency: "monthly" as const, priority: 0.6 },
      { url: `${root}/extras`, changeFrequency: "weekly" as const, priority: 0.7 },
      { url: `${root}/eclipse-2027`, changeFrequency: "weekly" as const, priority: 0.8 },
      { url: `${root}/tour-operators`, changeFrequency: "monthly" as const, priority: 0.4 },
      { url: `${root}/contact`, changeFrequency: "monthly" as const, priority: 0.5 },
    ]
  })

  const destPages: MetadataRoute.Sitemap = destinations
    .filter(
      (d) =>
        d.slug?.current &&
        !isEmptyListing(packages, "destination", d.slug.current) &&
        // Redirected to its category page, so it must not be submitted.
        !DESTINATION_SUPERSEDED_BY_CATEGORY[d.slug.current],
    )
    .flatMap((d) => INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}/${locale}/destinations/${d.slug!.current}`,
      ...(sitemapDate(d._updatedAt)
        ? { lastModified: sitemapDate(d._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })))

  const categoryPages: MetadataRoute.Sitemap = categories
    .filter((category) => category.slug?.current && !isEmptyListing(packages, "category", category.slug.current))
    .flatMap((category) => INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}/${locale}/categories/${category.slug.current}`,
      ...(sitemapDate(category._updatedAt)
        ? { lastModified: sitemapDate(category._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })))

  const pkgPages: MetadataRoute.Sitemap = packages
    .filter((p) => p.slug?.current && !CANONICAL_PACKAGE_SLUG[p.slug.current])
    .flatMap((p) => INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}/${locale}/packages/${p.slug.current}`,
      ...(sitemapDate(p._updatedAt)
        ? { lastModified: sitemapDate(p._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })))

  const blogPages: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug?.current)
    .flatMap((p) => INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}/${locale}/blog/${p.slug.current}`,
      ...(sitemapDate(p._updatedAt ?? p.publishedAt)
        ? { lastModified: sitemapDate(p._updatedAt ?? p.publishedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })))

  return [...statics, ...destPages, ...categoryPages, ...pkgPages, ...blogPages].map(withAlternates)
}
