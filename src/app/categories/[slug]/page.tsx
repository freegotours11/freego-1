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

export const dynamic = "force-dynamic"

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      {/* Hero Section */}
      <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={category.title}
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
            {category.title}
          </h1>
          {category.description && (
            <p className="max-w-2xl text-white/90 text-base md:text-lg leading-relaxed">
              {category.description}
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
                  Home
                </Link>
                <span>/</span>
                <span className="text-foreground">{category.title}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-medium mb-8">
                {category.title} Packages
              </h2>

              {packages.length === 0 ? (
                <p className="text-muted-foreground">
                  No packages available for this category yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {packages.map((pkg: Package) => (
                    <PackageCard key={pkg._id} pkg={pkg} />
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar — Best Sellers */}
            {bestSellers.length > 0 && (
              <aside className="w-full lg:w-80 shrink-0 lg:sticky lg:top-24 lg:self-start">
                <h2 className="text-lg font-semibold uppercase tracking-wider mb-5">
                  Best Sellers
                </h2>
                <div className="flex flex-col gap-4">
                  {bestSellers.slice(0, 6).map((item: Package) => (
                    <BestSellerCard key={item._id} item={item} />
                  ))}
                </div>
              </aside>
            )}
          </div>
        </main>
      </div>

      <Footer destinations={destinations} />
    </div>
  )
}

function PackageCard({ pkg }: { pkg: Package }) {
  const imageUrl = pkg.image ? urlFor(pkg.image).url() : null

  return (
    <div className="group rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-56 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={pkg.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        {pkg.destination && (
          <span className="absolute top-3 left-3 bg-brand-red text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {pkg.destination.title}
          </span>
        )}
        {pkg.isBestSeller && (
          <span className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Best Seller
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-semibold text-lg leading-tight">{pkg.title}</h3>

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

        {pkg.excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {pkg.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          {pkg.price && (
            <span className="font-semibold text-brand-red">{pkg.price}</span>
          )}
          <Link
            href={`/packages/${pkg.slug.current}`}
            className="text-sm font-medium text-primary underline underline-offset-2 hover:no-underline ml-auto"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  )
}
