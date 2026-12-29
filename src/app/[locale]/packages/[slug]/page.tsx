/* eslint-disable @typescript-eslint/no-explicit-any */
import { notFound } from "next/navigation"
import { preload } from "react-dom"
import { Link } from "@/i18n/navigation"
import Navbar from "@/components/general/navbar"
import DeferredBg from "@/components/general/deferred-bg"
import Footer from "@/components/landing/footer"
import {
  getPackageBySlug,
  getPackagesByDestination,
  getDestinations,
  getSiteSettings,
} from "@/lib/sanity/fetch"
import type { Package, ItineraryDay, FaqItem } from "@/lib/sanity/fetch"
import { urlFor, urlForOg, urlForOptimized } from "@/lib/sanity/image"
import { PackageCard } from "@/components/packages/package-card"
import PackageGallery from "@/components/packages/package-gallery"
import PackageTabNav from "@/components/packages/package-tab-nav"
import ItineraryAccordion from "@/components/packages/itinerary-accordion"
import EnquiryWidget from "@/components/packages/enquiry-widget"
import StickyWhatsAppBar from "@/components/packages/sticky-whatsapp-bar"
import { AddOnsProvider } from "@/components/packages/add-ons"
import FaqAccordion from "@/components/packages/faq-accordion"
import ViewCounter from "@/components/general/view-counter"
import { enquiryRef } from "@/lib/contact"
import { PortableText } from "@portabletext/react"
import {
  TimerIcon,
  SewingPinFilledIcon,
  StarFilledIcon,
  PersonIcon,
  HomeIcon,
  CheckCircledIcon,
  CrossCircledIcon,
} from "@radix-ui/react-icons"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { localizedField, localizedBlockField, localizedArray } from "@/lib/i18n/localized-field"
import { serializeJsonLd } from "@/lib/utils"
import { breadcrumbJsonLd, CANONICAL_PACKAGE_SLUG, pageMetadata } from "@/lib/i18n/metadata"
import { destinationHref } from "@/lib/superseded-listings"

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
  const pkg = await getPackageBySlug(slug)
  if (!pkg) return { title: "Tour Package" }
  const title = localizedField(pkg, "seoTitle", locale) || localizedField(pkg, "title", locale)
  const description =
    localizedField(pkg, "seoDescription", locale) || localizedField(pkg, "excerpt", locale) || undefined
  const imageUrl = pkg.image ? urlForOg(pkg.image) : undefined
  return pageMetadata({
    locale,
    path: `/packages/${slug}`,
    ...(CANONICAL_PACKAGE_SLUG[slug]
      ? { canonicalPath: `/packages/${CANONICAL_PACKAGE_SLUG[slug]}` }
      : {}),
    title,
    description,
    image: imageUrl,
  })
}

const TOUR_TYPE_LABEL_KEYS: Record<string, string> = {
  package: "ttPackage",
  multiDay: "ttMultiDay",
  dayTrip: "ttDayTrip",
  shoreExcursion: "ttShoreExcursion",
}
const GROUP_SIZE_LABEL_KEYS: Record<string, string> = {
  private: "gsPrivate",
  smallGroup: "gsSmallGroup",
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: routeLocale, slug } = await params
  setRequestLocale(routeLocale)
  const locale = await getLocale()
  const t = await getTranslations("common")
  const tDetail = await getTranslations("packageDetail")
  const tExplore = await getTranslations("explore")

  const [pkg, destinations, siteSettings] = await Promise.all([
    getPackageBySlug(slug),
    getDestinations().catch(() => []),
    getSiteSettings(),
  ])

  if (!pkg) {
    notFound()
  }

  const title = localizedField(pkg, "title", locale)
  const categoryTitle = pkg.category ? localizedField(pkg.category, "title", locale) : null
  const destTitle = pkg.destination ? localizedField(pkg.destination, "title", locale) : null
  const descriptionBlocks = localizedBlockField(pkg, "description", locale)
  const highlights = localizedArray<Package, string>(pkg, "highlights", locale)
  const included = localizedArray<Package, string>(pkg, "included", locale)
  const excluded = localizedArray<Package, string>(pkg, "excluded", locale)
  const itinerary = localizedArray<Package, ItineraryDay>(pkg, "itinerary", locale)
  const itineraryReturn = localizedArray<Package, ItineraryDay>(pkg, "itineraryReturn", locale)
  const faqs = localizedArray<Package, FaqItem>(pkg, "faqs", locale).filter(
    (f) => f.question?.trim() && f.answer?.trim(),
  )
  const languages = localizedArray<Package, string>(pkg, "languages", locale)
  const whatToBring = localizedArray<Package, string>(pkg, "whatToBring", locale)
  const pickupInfo = localizedField(pkg, "pickupInfo", locale)
  const cancellationPolicy = localizedField(pkg, "cancellationPolicy", locale)

  // Gallery: main image first, then any gallery images
  const galleryUrls = [
    pkg.image ? urlFor(pkg.image).url() : null,
    ...(pkg.gallery || []).map((img: any) => urlFor(img).url()),
  ].filter(Boolean) as string[]
  const videoUrl = pkg.video?.asset?.url
  const videoPosterImage = pkg.image || pkg.gallery?.[0]
  const videoPoster = videoPosterImage
    ? urlForOptimized(videoPosterImage, 1600)
    : galleryUrls[0]
  // With a video, the poster is the largest element on first paint (the LCP), but the
  // browser only discovers it once the <video> tag is parsed. Fetch it early.
  if (videoUrl && videoPoster) {
    preload(videoPoster, { as: "image", fetchPriority: "high" })
  }

  const addOns = (pkg.addOns ?? [])
    .filter((a) => a.label)
    .map((a) => ({ key: a._key, label: localizedField(a, "label", locale), price: a.price }))
  const tiers = (pkg.options ?? [])
    .filter((o) => o.label)
    .map((o) => ({ key: o._key, label: localizedField(o, "label", locale), price: o.price }))
  const stops = (pkg.stops ?? []).filter((s) => s.name)
  const reviews = pkg.reviews ?? []

  // Trips picked in the Studio, else others in the same destination
  let related: Package[] = (pkg.pairsWith ?? []).filter((p) => p?.slug?.current && p._id !== pkg._id)
  if (related.length === 0 && pkg.destination?.slug?.current) {
    related = (await getPackagesByDestination(pkg.destination.slug.current).catch(() => []))
      .filter((p) => p._id !== pkg._id)
      .slice(0, 3)
  }

  const destinationOptions = destinations
    .filter((d) => d.slug?.current)
    .map((d) => ({ slug: d.slug!.current, label: localizedField(d, "title", locale) }))

  const tourTypeLabel = pkg.tourType && TOUR_TYPE_LABEL_KEYS[pkg.tourType]
    ? tExplore(TOUR_TYPE_LABEL_KEYS[pkg.tourType])
    : null
  const groupSizeLabel = pkg.groupSize && GROUP_SIZE_LABEL_KEYS[pkg.groupSize]
    ? tExplore(GROUP_SIZE_LABEL_KEYS[pkg.groupSize])
    : null
  const groupRange = pkg.groupMin && pkg.groupMax ? `${pkg.groupMin}–${pkg.groupMax}` : null

  const hasOverview = (descriptionBlocks && descriptionBlocks.length > 0) || highlights.length > 0
  const hasFacts = Boolean(
    pkg.duration || pkg.durationDays || tourTypeLabel || groupSizeLabel || destTitle || categoryTitle,
  )
  const hasItinerary = itinerary.length > 0
  const hasIncluded = included.length > 0 || excluded.length > 0
  const hasGoodToKnow = Boolean(
    pickupInfo || cancellationPolicy || languages.length > 0 || whatToBring.length > 0,
  )
  const hasFaq = faqs.length > 0
  const hasRelated = related.length > 0

  // Build the sticky tab nav only from sections that have content
  const tabs: { id: string; label: string }[] = []
  if (hasOverview) tabs.push({ id: "overview", label: tDetail("tabOverview") })
  if (hasItinerary) tabs.push({ id: "itinerary", label: tDetail("tabItinerary") })
  if (hasIncluded) tabs.push({ id: "included", label: tDetail("tabIncluded") })
  if (hasGoodToKnow) tabs.push({ id: "good-to-know", label: tDetail("tabGoodToKnow") })
  if (hasFaq) tabs.push({ id: "faq", label: tDetail("tabFaq") })
  if (hasRelated) tabs.push({ id: "related", label: tDetail("tabRelated") })

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com"
  const packageJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: title,
    ...(localizedField(pkg, "excerpt", locale) ? { description: localizedField(pkg, "excerpt", locale) } : {}),
    url: `${siteUrl}/${locale}/packages/${slug}`,
    inLanguage: locale,
    ...(galleryUrls[0] ? { image: galleryUrls[0] } : {}),
    // Reference the site-wide TravelAgency node (layout) instead of a second, incomplete one
    provider: { "@id": `${siteUrl}/#organization` },
    ...(pkg.priceFrom
      ? { offers: { "@type": "Offer", price: pkg.priceFrom, priceCurrency: "USD", availability: "https://schema.org/InStock" } }
      : {}),
  }

  const faqJsonLd = hasFaq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null

  const stickyMessage = tDetail("whatsappMessage", { tour: title, ref: enquiryRef(locale, slug) })

  const breadcrumbs = breadcrumbJsonLd(locale, [
    { name: t("home"), path: "/" },
    ...(pkg.destination?.slug?.current && destTitle
      ? [{ name: destTitle, path: destinationHref(pkg.destination.slug.current) }]
      : []),
    { name: title, path: `/packages/${slug}` },
  ])

  return (
    <AddOnsProvider options={addOns} tiers={tiers}>
    <div className="min-h-screen flex flex-col pb-20 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(packageJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      <Navbar variant="solid" />

      <div className="flex-1 relative">
        <DeferredBg src="/pattern-bg2.webp" />
        <main className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 pt-28 pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">
              {t("home")}
            </Link>
            <span>/</span>
            {pkg.destination && (
              <>
                <Link
                  href={destinationHref(pkg.destination.slug.current)}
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
          <div className="mb-5">
            <h1 className="font-display text-3xl md:text-4xl mb-2">{title}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <ViewCounter type="package" id={pkg._id} />
            </div>
          </div>

          {/* Gallery */}
          {(galleryUrls.length > 0 || videoUrl) && (
            <div className="mb-6">
              <PackageGallery
                images={galleryUrls}
                alt={title}
                videoUrl={videoUrl}
                videoPoster={videoPoster}
              />
            </div>
          )}

          {/* Facts bar */}
          {hasFacts && (
            <div className="mb-8 grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-3">
              {(pkg.duration || pkg.durationDays) && (
                <Fact icon={<TimerIcon className="w-5 h-5" />} label={tDetail("factDuration")} value={localizedField(pkg, "duration", locale) || `${pkg.durationDays} ${tDetail("days")}`} />
              )}
              {tourTypeLabel && (
                <Fact icon={<HomeIcon className="w-5 h-5" />} label={tDetail("factType")} value={tourTypeLabel} />
              )}
              {groupSizeLabel && (
                <Fact icon={<PersonIcon className="w-5 h-5" />} label={tDetail("factGroup")} value={groupRange ? `${groupSizeLabel} · ${groupRange}` : groupSizeLabel} />
              )}
              {destTitle && (
                <Fact
                  icon={<SewingPinFilledIcon className="w-5 h-5" />}
                  label={tDetail("factDestination")}
                  value={pkg.citiesCount ? `${destTitle} · ${tDetail("citiesCount", { count: pkg.citiesCount })}` : destTitle}
                />
              )}
              {categoryTitle && (
                <Fact icon={<StarFilledIcon className="w-5 h-5" />} label={tDetail("factTheme")} value={categoryTitle} href={pkg.category?.slug?.current ? `/categories/${pkg.category.slug.current}` : undefined} />
              )}
            </div>
          )}

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="order-last min-w-0 flex-1 lg:order-first">
              {tabs.length > 1 && <PackageTabNav tabs={tabs} />}

              <p className="mb-8 text-sm text-muted-foreground">{tDetail("fixedPriceNote")}</p>

              {/* Overview */}
              {hasOverview && (
                <section id="overview" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabOverview")}</h2>
                  {descriptionBlocks && descriptionBlocks.length > 0 && (
                    <div className="prose prose-neutral max-w-none text-muted-foreground mb-6">
                      <PortableText value={descriptionBlocks} />
                    </div>
                  )}
                  {highlights.length > 0 && (
                    <div className="bg-accent/40 rounded-xl p-5">
                      <h3 className="font-tagline text-sm mb-3">{tDetail("highlights")}</h3>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {highlights.map((h, i) => (
                          <li key={i} className="flex gap-2 text-sm">
                            <CheckCircledIcon className="w-4 h-4 mt-0.5 text-brand-green shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}

              {/* Itinerary */}
              {stops.length > 0 && (
                <section className="mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("stops")}</h2>
                  <ol className="space-y-2">
                    {stops.map((s) => (
                      <li key={s._key} className="flex gap-4">
                        <bdi className="w-20 shrink-0 text-muted-foreground">{s.time}</bdi>
                        <span>{localizedField(s, "name", locale)}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {hasItinerary && (
                <section id="itinerary" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabItinerary")}</h2>
                  {itineraryReturn.length > 0 && (
                    <h3 className="font-semibold mb-3">{localizedField(pkg, "itineraryTitle", locale)}</h3>
                  )}
                  <ItineraryAccordion days={itinerary} />
                  {itineraryReturn.length > 0 && (
                    <>
                      <h3 className="font-semibold mt-6 mb-3">{localizedField(pkg, "itineraryReturnTitle", locale)}</h3>
                      <ItineraryAccordion days={itineraryReturn} />
                    </>
                  )}
                </section>
              )}

              {/* Included & Excluded */}
              {hasIncluded && (
                <section id="included" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabIncluded")}</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {included.length > 0 && (
                      <div>
                        <h3 className="font-tagline text-sm mb-3 text-green-700">{tDetail("included")}</h3>
                        <ul className="space-y-2">
                          {included.map((item, i) => (
                            <li key={i} className="flex gap-2 text-sm">
                              <CheckCircledIcon className="w-4 h-4 mt-0.5 text-green-600 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {excluded.length > 0 && (
                      <div>
                        <h3 className="font-tagline text-sm mb-3 text-red-700">{tDetail("excluded")}</h3>
                        <ul className="space-y-2">
                          {excluded.map((item, i) => (
                            <li key={i} className="flex gap-2 text-sm">
                              <CrossCircledIcon className="w-4 h-4 mt-0.5 text-red-500 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Good to know: pickup, languages, cancellation, what to bring */}
              {hasGoodToKnow && (
                <section id="good-to-know" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabGoodToKnow")}</h2>
                  <dl className="space-y-4 text-sm">
                    {pickupInfo && (
                      <div>
                        <dt className="font-tagline mb-1">{tDetail("pickup")}</dt>
                        <dd className="text-muted-foreground whitespace-pre-line">{pickupInfo}</dd>
                      </div>
                    )}
                    {languages.length > 0 && (
                      <div>
                        <dt className="font-tagline mb-1">{tDetail("languages")}</dt>
                        <dd className="text-muted-foreground">{languages.join(", ")}</dd>
                      </div>
                    )}
                    {cancellationPolicy && (
                      <div>
                        <dt className="font-tagline mb-1">{tDetail("cancellation")}</dt>
                        <dd className="text-muted-foreground whitespace-pre-line">{cancellationPolicy}</dd>
                      </div>
                    )}
                    {whatToBring.length > 0 && (
                      <div>
                        <dt className="font-tagline mb-1">{tDetail("whatToBring")}</dt>
                        <dd>
                          <ul className="list-disc ps-5 space-y-1 text-muted-foreground">
                            {whatToBring.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* FAQ */}
              {hasFaq && (
                <section id="faq" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("faqTitle")}</h2>
                  <FaqAccordion items={faqs} />
                </section>
              )}

              {reviews.length > 0 && (
                <section id="reviews" className="scroll-mt-28 mb-12">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabReviews")}</h2>
                  <div className="space-y-4">
                    {reviews.map((r) => (
                      <blockquote key={r._id} className="rounded-xl border border-border bg-card p-4 text-sm">
                        <p className="whitespace-pre-line">{localizedField(r, "content", locale)}</p>
                        <footer className="mt-2 text-muted-foreground">
                          {[localizedField(r, "name", locale), r.country, r.date && new Date(r.date).toLocaleDateString(locale, { year: "numeric", month: "long", timeZone: "UTC" })].filter(Boolean).join(" · ")}
                          {r.sourceUrl && (
                            <> · <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{r.source || "Source"}</a></>
                          )}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                </section>
              )}

              {/* Related */}
              {hasRelated && (
                <section id="related" className="scroll-mt-28 mb-4">
                  <h2 className="font-display text-2xl mb-4">{tDetail("tabRelated")}</h2>
                  <div className="flex flex-col gap-5">
                    {related.map((rp) => (
                      <PackageCard key={rp._id} pkg={rp} locale={locale} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sticky enquiry sidebar */}
            <aside className="order-first w-full shrink-0 lg:sticky lg:top-24 lg:order-last lg:w-80 lg:self-start">
              <EnquiryWidget
                price={pkg.price}
                packageTitle={title}
                packageSlug={pkg.slug.current}
                destinations={destinationOptions}
                preselectedSlug={pkg.destination?.slug?.current}
                whatsappNumber={siteSettings?.whatsappNumber}
              />
            </aside>
          </div>
        </main>
      </div>

      <Footer destinations={destinations} locale={locale} />
      <StickyWhatsAppBar
        whatsappNumber={siteSettings?.whatsappNumber}
        message={stickyMessage}
        packageTitle={title}
        packageSlug={pkg.slug.current}
      />
    </div>
    </AddOnsProvider>
  )
}

function Fact({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  return (
    <div className="flex min-h-16 items-center gap-2.5 rounded-lg border border-border bg-card/80 p-3">
      <span className="text-brand-green shrink-0">{icon}</span>
      <div className="leading-tight">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium">
          {href ? (
            <Link href={href} className="underline underline-offset-2 hover:text-brand-green"><bdi>{value}</bdi></Link>
          ) : (
            <bdi>{value}</bdi>
          )}
        </p>
      </div>
    </div>
  )
}
