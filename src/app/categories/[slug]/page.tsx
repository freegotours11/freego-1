/* eslint-disable @typescript-eslint/no-explicit-any */
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import {
  getCategoryBySlug,
  getPackagesByCategory,
  getBestSellerPackages,
  getDestinations,
} from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import type { Package } from "@/lib/sanity/fetch"
import { BestSellerCard } from "@/components/general/best-seller-card"
import { getLocale, getTranslations } from "next-intl/server"
import { localizedField } from "@/lib/i18n/localized-field"

export const dynamic = "force-dynamic"

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const locale = await getLocale()
  const t = await getTranslations("common")

  const [category, packages, bestSellers, destinations] = await Promise.all([
    getCategoryBySlug(slug),
    getPackagesByCategory(slug),
    getBestSellerPackages(),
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
      <Navbar variant="dark" />

      {/* Hero Section */}
      <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-brand-red/30" />
        )}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-white/90 text-base md:text-lg leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Packages + Sidebar */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "url('/pattern-bg2.png')",
            backgroundSize: "200px",
            backgroundRepeat: "repeat",
            opacity: 0.03,
            zIndex: 0,
          }}
        />
        <main className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-20">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8 flex-wrap">
                <Link
                  href="/"
                  className="hover:text-foreground transition-colors"
                >
                  {t("home")}
                </Link>
                <span>/</span>
                <span className="text-foreground">{title}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-medium mb-8">
                {t("categoryPackages", { name: title })}
              </h2>

              {packages.length === 0 ? (
                <p className="text-muted-foreground">
                  {t("noPackagesCategory")}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {packages.map((pkg: Package) => (
                    <PackageCard key={pkg._id} pkg={pkg} locale={locale} />
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar — Best Sellers */}
            {bestSellers.length > 0 && (
              <aside className="w-full lg:w-80 shrink-0 lg:sticky lg:top-24 lg:self-start">
                <h2 className="text-lg font-semibold uppercase tracking-wider mb-5">
                  {t("bestSellers")}
                </h2>
                <div className="flex flex-col gap-4">
                  {bestSellers.slice(0, 6).map((item: Package) => (
                    <BestSellerCard key={item._id} item={item} locale={locale} />
                  ))}
                </div>
              </aside>
            )}
          </div>
        </main>
      </div>

      <Footer destinations={destinations} locale={locale} />
    </div>
  )
}

function PackageCard({ pkg, locale = "en" }: { pkg: Package; locale?: string }) {
  const imageUrl = pkg.image ? urlFor(pkg.image).url() : null
  const title = localizedField(pkg, "title", locale)
  const excerpt = localizedField(pkg, "excerpt", locale)
  const destTitle = pkg.destination ? localizedField(pkg.destination, "title", locale) : null

  return (
    <div className="group rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-56 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        {destTitle && (
          <span className="absolute top-3 start-3 bg-brand-red text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {destTitle}
          </span>
        )}
        {pkg.isBestSeller && (
          <span className="absolute top-3 end-3 bg-yellow-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Best Seller
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-semibold text-lg leading-tight">{title}</h3>

        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {pkg.duration && (
            <span className="flex items-center gap-1">
              <span>⏱</span> {pkg.duration}
            </span>
          )}
          {pkg.departure && (
            <span className="flex items-center gap-1">
              <span>📍</span> {pkg.departure}
            </span>
          )}
        </div>

        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {excerpt}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          {pkg.price && (
            <span className="font-semibold text-brand-red">{pkg.price}</span>
          )}
          <Link
            href={`/packages/${pkg.slug.current}`}
            className="text-sm font-medium text-primary underline underline-offset-2 hover:no-underline ms-auto"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  )
}
