import type { MetadataRoute } from "next"
import { getDestinations, getPackages, getPosts } from "@/lib/sanity/fetch"

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://freego.tours"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, packages, posts] = await Promise.all([
    getDestinations().catch(() => []),
    getPackages().catch(() => []),
    getPosts().catch(() => []),
  ])

  const statics: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/destinations`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/experiences`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/plan-your-trip`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ]

  const destPages: MetadataRoute.Sitemap = destinations
    .filter((d) => d.slug?.current)
    .map((d) => ({
      url: `${BASE}/destinations/${d.slug!.current}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))

  const pkgPages: MetadataRoute.Sitemap = packages
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${BASE}/packages/${p.slug.current}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))

  const blogPages: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${BASE}/blog/${p.slug.current}`,
      lastModified: p.publishedAt ? new Date(p.publishedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))

  return [...statics, ...destPages, ...pkgPages, ...blogPages]
}
