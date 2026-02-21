/* eslint-disable @typescript-eslint/no-explicit-any */
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import {
  getDestinationBySlug,
  getPackagesByDestination,
} from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import type { Package } from "@/lib/sanity/fetch"

export const dynamic = "force-dynamic"

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [destination, packages] = await Promise.all([
    getDestinationBySlug(slug),
    getPackagesByDestination(slug),
  ])

  if (!destination) {
    notFound()
  }

  const heroImage = destination.image ? urlFor(destination.image).url() : null

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      {/* Hero Section */}
      <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={destination.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-brand-red/30" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">
            {destination.title}
          </h1>
          {destination.description && (
            <p className="max-w-2xl text-white/90 text-base md:text-lg leading-relaxed">
              {destination.description}
            </p>
          )}
        </div>
      </div>

      {/* Packages Grid */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-20">
        <h2 className="text-2xl md:text-3xl font-medium mb-8">
          Packages in {destination.title}
        </h2>

        {packages.length === 0 ? (
          <p className="text-muted-foreground">
            No packages available for this destination yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg: Package) => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

function PackageCard({ pkg }: { pkg: Package }) {
  const imageUrl = pkg.image ? urlFor(pkg.image).url() : null

  return (
    <div className="group rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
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
        {pkg.category && (
          <span className="absolute top-3 left-3 bg-brand-red text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {pkg.category.title}
          </span>
        )}
        {pkg.isBestSeller && (
          <span className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Best Seller
          </span>
        )}
      </div>

      {/* Content */}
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

        {pkg.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {pkg.description}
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
