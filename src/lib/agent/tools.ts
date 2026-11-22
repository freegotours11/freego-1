import "server-only"
import {
  getCategories,
  getDestinations,
  getPackageBySlug,
  getPackages,
  getPosts,
  getSiteSettings,
  type Package,
} from "@/lib/sanity/fetch"
import { localizedArray, localizedField } from "@/lib/i18n/localized-field"
import { SITE_URL } from "./site"

// Read-only tools exposed to AI agents through the MCP server (/api/mcp)
// and, in the browser, through WebMCP. Every tool returns plain JSON.

type Locale = "en" | "ar"
type Args = Record<string, unknown>

export interface AgentTool {
  name: string
  title: string
  description: string
  inputSchema: Record<string, unknown>
  run: (args: Args) => Promise<unknown>
}

const localeSchema = {
  type: "string",
  enum: ["en", "ar"],
  default: "en",
  description: "Response language: 'en' (English) or 'ar' (Arabic).",
}

function readLocale(args: Args): Locale {
  return args.locale === "ar" ? "ar" : "en"
}

function readString(args: Args, key: string): string | undefined {
  const value = args[key]
  return typeof value === "string" && value.trim() ? value.trim() : undefined
}

function summarizePackage(pkg: Package, locale: Locale) {
  return {
    slug: pkg.slug?.current,
    title: localizedField(pkg, "title", locale),
    summary: localizedField(pkg, "excerpt", locale) || undefined,
    priceFrom: pkg.priceFrom ?? undefined,
    price: pkg.price ?? undefined,
    currency: pkg.priceFrom ? "USD" : undefined,
    duration: pkg.duration ?? (pkg.durationDays ? `${pkg.durationDays} days` : undefined),
    tourType: pkg.tourType ?? undefined,
    destination: pkg.destination ? localizedField(pkg.destination, "title", locale) : undefined,
    category: pkg.category ? localizedField(pkg.category, "title", locale) : undefined,
    rating: pkg.rating ?? undefined,
    bestSeller: pkg.isBestSeller || undefined,
    url: pkg.slug?.current ? `${SITE_URL}/${locale}/packages/${pkg.slug.current}` : undefined,
  }
}

export const agentTools: AgentTool[] = [
  {
    name: "search_tours",
    title: "Search tours",
    description:
      "Search FreeGo Tours' Egypt tour packages (Aswan, Luxor, Cairo, Nile cruises, Red Sea...). Filter by free-text query, destination slug, category slug or maximum price. Returns summaries with links.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Free-text search, e.g. 'Abu Simbel' or 'Nile cruise'." },
        destination: { type: "string", description: "Destination slug from list_destinations, e.g. 'aswan'." },
        category: { type: "string", description: "Category slug from list_categories." },
        maxPrice: { type: "number", description: "Maximum 'price from' in USD." },
        limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
        locale: localeSchema,
      },
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const query = readString(args, "query")?.toLowerCase()
      const destination = readString(args, "destination")
      const category = readString(args, "category")
      const maxPrice = typeof args.maxPrice === "number" ? args.maxPrice : undefined
      const limit = Math.min(Math.max(Number(args.limit) || 20, 1), 50)

      const packages = await getPackages().catch((): Package[] => [])
      const results = packages.filter((pkg) => {
        if (destination && pkg.destination?.slug?.current !== destination) return false
        if (category && pkg.category?.slug?.current !== category) return false
        if (maxPrice !== undefined && (pkg.priceFrom === undefined || pkg.priceFrom > maxPrice)) return false
        if (query) {
          const haystack = [
            pkg.title, pkg.title_ar, pkg.excerpt, pkg.excerpt_ar,
            pkg.destination?.title, pkg.category?.title, pkg.tourType,
            ...(pkg.highlights ?? []),
          ].filter(Boolean).join(" ").toLowerCase()
          if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false
        }
        return true
      })

      return {
        total: results.length,
        tours: results.slice(0, limit).map((pkg) => summarizePackage(pkg, locale)),
      }
    },
  },
  {
    name: "get_tour",
    title: "Get tour details",
    description:
      "Get the full details of one tour package by slug: price, duration, highlights, day-by-day itinerary, what is included and excluded, and the booking link.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Tour slug from search_tours." },
        locale: localeSchema,
      },
      required: ["slug"],
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const slug = readString(args, "slug")
      if (!slug) throw new Error("'slug' is required")
      const pkg = await getPackageBySlug(slug).catch(() => null)
      if (!pkg) throw new Error(`No tour found with slug '${slug}'`)
      return {
        ...summarizePackage(pkg, locale),
        departure: pkg.departure ?? undefined,
        groupSize: pkg.groupSize ?? undefined,
        highlights: localizedArray(pkg, "highlights", locale) ?? [],
        included: localizedArray(pkg, "included", locale) ?? [],
        excluded: localizedArray(pkg, "excluded", locale) ?? [],
        itinerary: (localizedArray(pkg, "itinerary", locale) ?? []).map(
          (day: { day?: number; title?: string; description?: string; overnight?: string; meals?: string }) => ({
            day: day.day,
            title: day.title,
            description: day.description,
            overnight: day.overnight,
            meals: day.meals,
          }),
        ),
        bookingUrl: `${SITE_URL}/${locale}/plan-your-trip`,
      }
    },
  },
  {
    name: "list_destinations",
    title: "List destinations",
    description: "List the Egyptian destinations FreeGo Tours operates in, with slugs usable in search_tours.",
    inputSchema: {
      type: "object",
      properties: { locale: localeSchema },
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const destinations = await getDestinations().catch(() => [])
      return destinations
        .filter((d) => d.slug?.current)
        .map((d) => ({
          slug: d.slug!.current,
          name: localizedField(d, "title", locale),
          description: localizedField(d, "description", locale),
          url: `${SITE_URL}/${locale}/destinations/${d.slug!.current}`,
        }))
    },
  },
  {
    name: "list_categories",
    title: "List tour categories",
    description: "List tour categories (e.g. day tours, Nile cruises, packages) with slugs usable in search_tours.",
    inputSchema: {
      type: "object",
      properties: { locale: localeSchema },
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const categories = await getCategories().catch(() => [])
      return categories
        .filter((c) => c.slug?.current)
        .map((c) => ({
          slug: c.slug.current,
          name: localizedField(c, "title", locale),
          description: localizedField(c, "description", locale) || undefined,
          url: `${SITE_URL}/${locale}/categories/${c.slug.current}`,
        }))
    },
  },
  {
    name: "list_blog_posts",
    title: "List travel guides",
    description: "List FreeGo Tours' Egypt travel guide articles with links.",
    inputSchema: {
      type: "object",
      properties: { locale: localeSchema },
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const posts = await getPosts().catch(() => [])
      return posts
        .filter((p) => p.slug?.current)
        .map((p) => ({
          slug: p.slug.current,
          title: localizedField(p, "title", locale),
          excerpt: localizedField(p, "excerpt", locale) || undefined,
          publishedAt: p.publishedAt,
          url: `${SITE_URL}/${locale}/blog/${p.slug.current}`,
        }))
    },
  },
  {
    name: "get_contact_info",
    title: "Get contact and booking info",
    description:
      "Get FreeGo Tours' contact details (email, phone, WhatsApp, social links) and the URL of the trip-request form. Bookings are confirmed by the FreeGo team, not instantly.",
    inputSchema: {
      type: "object",
      properties: { locale: localeSchema },
      additionalProperties: false,
    },
    async run(args) {
      const locale = readLocale(args)
      const settings = await getSiteSettings().catch(() => null)
      const whatsapp = settings?.whatsappNumber?.replace(/[^\d]/g, "")
      return {
        name: "FreeGo Tours",
        email: settings?.email || "info@freegotours.com",
        phone: settings?.phone || undefined,
        whatsapp: whatsapp ? `https://wa.me/${whatsapp}` : undefined,
        facebook: settings?.facebookUrl || undefined,
        instagram: settings?.instagramUrl || undefined,
        tiktok: settings?.tiktokUrl || undefined,
        planYourTripUrl: `${SITE_URL}/${locale}/plan-your-trip`,
        contactUrl: `${SITE_URL}/${locale}/contact`,
        howToBook:
          "Send a trip request via the plan-your-trip form (or POST /api/booking, see /openapi.json). The FreeGo team replies by email/WhatsApp to confirm availability and price.",
      }
    },
  },
]

export function findAgentTool(name: string) {
  return agentTools.find((tool) => tool.name === name)
}
