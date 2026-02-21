/* eslint-disable @typescript-eslint/no-explicit-any */
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getPackageBySlug, getBestSellerPackages } from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import type { Package } from "@/lib/sanity/fetch"

export const dynamic = "force-dynamic"

export default async function PackagePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [pkg, bestSellers] = await Promise.all([
    getPackageBySlug(slug),
    getBestSellerPackages(),
  ])

  if (!pkg) {
    notFound()
  }

  const heroImage = pkg.image ? urlFor(pkg.image).url() : null

  // Build WhatsApp message
  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the package: ${pkg.title}${pkg.duration ? ` (${pkg.duration})` : ""}. Please provide more details.`,
  )
  const whatsappUrl = `https://wa.me/?text=${whatsappMessage}`

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-32">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
              <Link
                href="/"
                className="hover:text-foreground transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              {pkg.destination && (
                <>
                  <Link
                    href={`/destinations/${pkg.destination.slug.current}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {pkg.destination.title}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-foreground">{pkg.title}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-serif mb-4">
              {pkg.title}
            </h1>

            {/* Hero Image */}
            {heroImage && (
              <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden mb-8">
                <Image
                  src={heroImage}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap gap-3 mb-6">
              {pkg.category && (
                <span className="bg-brand-red/10 text-brand-red text-sm font-medium px-3 py-1 rounded-full">
                  {pkg.category.title}
                </span>
              )}
              {pkg.duration && (
                <span className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  ⏱ {pkg.duration}
                </span>
              )}
              {pkg.departure && (
                <span className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  📍 {pkg.departure}
                </span>
              )}
              {pkg.isBestSeller && (
                <span className="bg-yellow-100 text-yellow-700 text-sm font-medium px-3 py-1 rounded-full">
                  ⭐ Best Seller
                </span>
              )}
            </div>

            {/* Price badge */}
            {pkg.price && (
              <div className="inline-block bg-brand-red text-white font-semibold text-lg px-5 py-2 rounded-lg mb-6">
                {pkg.price}
              </div>
            )}

            {/* Description */}
            {pkg.description && (
              <div className="prose prose-neutral max-w-none mb-8">
                <p className="text-muted-foreground leading-relaxed text-base whitespace-pre-line">
                  {pkg.description}
                </p>
              </div>
            )}

            {/* WhatsApp CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book Now on WhatsApp
            </a>
          </div>

          {/* Sidebar — Best Sellers */}
          <aside className="w-full lg:w-80 shrink-0 sticky top-24 self-start">
            <h2 className="text-lg font-semibold uppercase tracking-wider mb-5">
              Best Sellers
            </h2>

            {bestSellers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No best sellers yet.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {bestSellers
                  .filter((b) => b._id !== pkg._id)
                  .slice(0, 6)
                  .map((item: Package) => (
                    <BestSellerCard key={item._id} item={item} />
                  ))}
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function BestSellerCard({ item }: { item: Package }) {
  const imageUrl = item.image ? urlFor(item.image).url() : null

  return (
    <Link href={`/packages/${item.slug.current}`} className="flex gap-3 group">
      <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium leading-tight group-hover:underline line-clamp-2">
          {item.title}
        </h4>
        {item.duration && (
          <p className="text-xs text-muted-foreground mt-1">{item.duration}</p>
        )}
      </div>
    </Link>
  )
}
