import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getPackageBySlug, getBestSellerPackages, getDestinations } from "@/lib/sanity/fetch"
import { urlFor } from "@/lib/sanity/image"
import type { Package } from "@/lib/sanity/fetch"
import { BestSellerCard } from "@/components/general/best-seller-card"
import BookingForm from "@/components/general/booking-form"
import { PortableText } from "@portabletext/react"
import { TimerIcon, SewingPinFilledIcon, StarFilledIcon } from "@radix-ui/react-icons"
import { getLocale, getTranslations } from "next-intl/server"
import { localizedField, localizedBlockField } from "@/lib/i18n/localized-field"

export const dynamic = "force-dynamic"

export default async function PackagePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const locale = await getLocale()
  const t = await getTranslations("common")

  const [pkg, bestSellers, destinations] = await Promise.all([
    getPackageBySlug(slug),
    getBestSellerPackages(),
    getDestinations().catch(() => []),
  ])

  if (!pkg) {
    notFound()
  }

  const heroImage = pkg.image ? urlFor(pkg.image).url() : null
  const title = localizedField(pkg, "title", locale)
  const categoryTitle = pkg.category ? localizedField(pkg.category, "title", locale) : null
  const destTitle = pkg.destination ? localizedField(pkg.destination, "title", locale) : null
  const descriptionBlocks = localizedBlockField(pkg, "description", locale)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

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
      <main className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-32">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
              <Link
                href="/"
                className="hover:text-foreground transition-colors"
              >
                {t("home")}
              </Link>
              <span>/</span>
              {pkg.destination && (
                <>
                  <Link
                    href={`/destinations/${pkg.destination.slug.current}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {destTitle}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-foreground">{title}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-serif mb-4">
              {title}
            </h1>

            {/* Hero Image */}
            {heroImage && (
              <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden mb-8">
                <Image
                  src={heroImage}
                  alt={title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap gap-3 mb-6">
              {categoryTitle && (
                <span className="bg-brand-red/10 text-brand-red text-sm font-medium px-3 py-1 rounded-full">
                  {categoryTitle}
                </span>
              )}
              {pkg.duration && (
                <span className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <TimerIcon className="w-4 h-4" /> {pkg.duration}
                </span>
              )}
              {pkg.departure && (
                <span className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <SewingPinFilledIcon className="w-4 h-4" /> {pkg.departure}
                </span>
              )}
              {pkg.isBestSeller && (
                <span className="bg-yellow-100 text-yellow-700 text-sm font-medium px-3 py-1 rounded-full flex items-center gap-1">
                  <StarFilledIcon className="w-4 h-4" /> {t("bestSeller")}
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
            {descriptionBlocks && Array.isArray(descriptionBlocks) && descriptionBlocks.length > 0 && (
              <div className="prose prose-neutral max-w-none mb-8 text-muted-foreground">
                <PortableText value={descriptionBlocks} />
              </div>
            )}

            {/* Booking CTA */}
            <BookingForm />
          </div>

          {/* Sidebar — Best Sellers */}
          <aside className="w-full lg:w-80 shrink-0 sticky top-24 self-start">
            <h2 className="text-lg font-semibold uppercase tracking-wider mb-5">
              {t("bestSellers")}
            </h2>

            {bestSellers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {t("noBestSellers")}
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {bestSellers
                  .filter((b) => b._id !== pkg._id)
                  .slice(0, 6)
                  .map((item: Package) => (
                    <BestSellerCard key={item._id} item={item} locale={locale} />
                  ))}
              </div>
            )}
          </aside>
        </div>
      </main>
      </div>

      <Footer destinations={destinations} locale={locale} />
    </div>
  )
}
