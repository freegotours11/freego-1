import type { MetadataRoute } from "next"
import {
  getCategories,
  getDestinations,
  getPackages,
  getPosts,
} from "@/lib/sanity/fetch"

const BASE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freego.tours").replace(
  /\/+$/,
  "",
)

function sitemapDate(value?: string): Date | undefined {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, categories, packages, posts] = await Promise.all([
    getDestinations().catch(() => []),
    getCategories().catch(() => []),
    getPackages().catch(() => []),
    getPosts().catch(() => []),
  ])

  const statics: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/destinations`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/experiences`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/plan-your-trip`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/reviews`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ]

  const destPages: MetadataRoute.Sitemap = destinations
    .filter((d) => d.slug?.current)
    .map((d) => ({
      url: `${BASE}/destinations/${d.slug!.current}`,
      ...(sitemapDate(d._updatedAt)
        ? { lastModified: sitemapDate(d._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))

  const categoryPages: MetadataRoute.Sitemap = categories
    .filter((category) => category.slug?.current)
    .map((category) => ({
      url: `${BASE}/categories/${category.slug.current}`,
      ...(sitemapDate(category._updatedAt)
        ? { lastModified: sitemapDate(category._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))

  const pkgPages: MetadataRoute.Sitemap = packages
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${BASE}/packages/${p.slug.current}`,
      ...(sitemapDate(p._updatedAt)
        ? { lastModified: sitemapDate(p._updatedAt) }
        : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))

  const blogPages: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${BASE}/blog/${p.slug.current}`,
      ...(sitemapDate(p._updatedAt ?? p.publishedAt)
        ? { lastModified: sitemapDate(p._updatedAt ?? p.publishedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))

  return [...statics, ...destPages, ...categoryPages, ...pkgPages, ...blogPages]
}
