import { notFound } from "next/navigation"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import Navbar from "@/components/general/navbar"
import DeferredBg from "@/components/general/deferred-bg"
import Footer from "@/components/landing/footer"
import {
  getCategoryBySlug,
  getPackagesByCategory,
  getDestinations,
  getPackageRefs,
} from "@/lib/sanity/fetch"
import { urlFor, urlForOg } from "@/lib/sanity/image"
import PackageExplorer from "@/components/packages/package-explorer"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { localizedField } from "@/lib/i18n/localized-field"
import { serializeJsonLd } from "@/lib/utils"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/i18n/metadata"
import { isEmptyListing } from "@/lib/listings"

export const revalidate = 3600

// Render on first visit, then serve from the cache and refresh in the background.
export async function generateStaticParams() {
  return []
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: routeLocale, slug } = await params
  setRequestLocale(routeLocale)
  const locale = await getLocale()
  const category = await getCategoryBySlug(slug)
  if (!category) return { title: "Tour Category" }
  const name = localizedField(category, "title", locale)
  const t = await getTranslations("common")
  const title = localizedField(category, "seoTitle", locale) || t("categorySeoTitle", { name })
  const description =
    localizedField(category, "seoDescription", locale) || t("categorySeoDescription", { name })
  const imageUrl = category.image ? urlForOg(category.image) : undefined
  const empty = isEmptyListing(await getPackageRefs(), "category", slug)
  const metadata = pageMetadata({
    locale,
    path: `/categories/${slug}`,
    title,
    description,
    image: imageUrl,
  })
  // Keep pages with nothing to book out of search results until they have packages.
  return empty ? { ...metadata, robots: { index: false, follow: true } } : metadata
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: routeLocale, slug } = await params
  setRequestLocale(routeLocale)
  const locale = await getLocale()
  const t = await getTranslations("common")

  const [category, packages, destinations] = await Promise.all([
    getCategoryBySlug(slug),
    getPackagesByCategory(slug),
    getDestinations().catch(() => []),
  ])

  if (!category) {
    notFound()
  }

  const heroImage = category.image ? urlFor(category.image).url() : null
  const title = localizedField(category, "title", locale)
  const description = localizedField(category, "description", locale)

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd(locale, [
              { name: t("home"), path: "/" },
              { name: title, path: `/categories/${slug}` },
            ]),
          ),
        }}
      />
      <Navbar />

      {/* Hero Section */}
      <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={title}
            fill
            className="object-cover"
            fetchPriority="high" loading="eager"
          />
        ) : (
          <div className="absolute inset-0 bg-brand-green/30" />
        )}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-white/85 mb-3">
            {t("brandIn", { name: title })}
          </p>
          <h1 className="font-display text-4xl md:text-6xl mb-4">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-white/90 text-base md:text-lg leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Packages */}
      <div className="flex-1 relative">
        <DeferredBg src="/pattern-bg2.webp" />
        <main className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">
              {t("home")}
            </Link>
            <span>/</span>
            <span className="text-foreground">{title}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-medium">
              {t("categoryPackages", { name: title })}
            </h2>
            <Link
              href="/plan-your-trip"
              className="inline-flex items-center justify-center rounded-md bg-brand-orange-solid text-white text-sm font-semibold px-5 py-2.5 hover:bg-brand-orange-solid/90 transition-colors shrink-0"
            >
              {t("helpMePlan")}
            </Link>
          </div>

          {packages.length === 0 ? (
            <p className="text-muted-foreground">{t("noPackagesCategory")}</p>
          ) : (
            <PackageExplorer packages={packages} locale={locale} />
          )}
        </main>
      </div>

      <Footer destinations={destinations} locale={locale} />
    </div>
  )
}
