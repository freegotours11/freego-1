import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import PageHeader from "@/components/general/page-header"
import ReviewForm from "@/components/reviews/review-form"
import { getApprovedReviews, getDestinations, getSiteSettings } from "@/lib/sanity/fetch"
import { localizedField } from "@/lib/i18n/localized-field"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { Star } from "lucide-react"
import { pageMetadata } from "@/lib/i18n/metadata"
import { serializeJsonLd } from "@/lib/utils"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("reviewsPage"),
    getLocale(),
  ])
  return pageMetadata({
    locale,
    path: "/reviews",
    title: t("heading"),
    description: t("description"),
    image: "/hero7.jpg",
  })
}

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [reviews, destinations, siteSettings, locale, t, tCommon] = await Promise.all([
    getApprovedReviews(),
    getDestinations(),
    getSiteSettings(),
    getLocale(),
    getTranslations("reviewsPage"),
    getTranslations("common"),
  ])

  const averageRating = reviews.length >= 3
    ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
    : null

  // Built from the same reviews the page shows, and only once the average is visible.
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com").replace(/\/+$/, "")
  // Google does not allow marking up reviews collected on other sites, so only our own go in.
  const ownReviews = reviews.filter((review) => !review.sourceUrl)
  const ownAverage = ownReviews.length >= 3
    ? ownReviews.reduce((total, review) => total + review.rating, 0) / ownReviews.length
    : null
  const reviewsJsonLd = ownAverage === null ? null : {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteUrl}/#organization`,
    name: "FreeGo Tours",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ownAverage.toFixed(1),
      reviewCount: ownReviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: ownReviews.map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: localizedField(review, "name", locale) },
      reviewBody: localizedField(review, "content", locale),
      reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5, worstRating: 1 },
    })),
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader
        path="/reviews"
        eyebrow={t("label")}
        heading={t("heading")}
        description={t("description")}
        image="/hero7.jpg"
        breadcrumbs={[{ label: tCommon("home"), href: "/" }, { label: t("heading") }]}
      />

      <main className="relative flex-1 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
            {averageRating !== null && (
            <div>
              <p className="text-sm text-muted-foreground">{t("ratingSummary")}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="font-display text-4xl tabular-nums">
                  {averageRating === null ? "—" : averageRating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1" aria-label={averageRating === null ? t("noRating") : t("starLabel", { rating: Math.round(averageRating) })}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star
                      key={value}
                      aria-hidden="true"
                      className={`size-5 ${averageRating !== null && value <= Math.round(averageRating) ? "fill-brand-orange text-brand-orange" : "text-border"}`}
                    />
                  ))}
                </span>
                <span className="text-sm text-muted-foreground">
                  {t("reviewsCount", { count: reviews.length })}
                </span>
              </div>
            </div>
            )}
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {t("moderationNote")}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:gap-16">
            <section aria-labelledby="approved-reviews-heading">
              <h2 id="approved-reviews-heading" className="font-display text-2xl">
                {t("approvedHeading")}
              </h2>
              {reviews.length === 0 ? (
                <div className="border-b border-border py-8">
                  <p className="font-medium">{t("noReviews")}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{t("noReviewsDescription")}</p>
                </div>
              ) : (
                <div className="mt-3 divide-y divide-border">
                  {reviews.map((review) => (
                    <article key={review._id} className="py-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="font-semibold">{localizedField(review, "name", locale)}</h3>
                        <span className="flex items-center gap-1" aria-label={t("starLabel", { rating: review.rating })}>
                          {Array.from({ length: 5 }, (_, index) => (
                            <Star
                              key={index}
                              aria-hidden="true"
                              className={`size-4 ${index < review.rating ? "fill-brand-orange text-brand-orange" : "text-border"}`}
                            />
                          ))}
                        </span>
                      </div>
                      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                        {localizedField(review, "content", locale)}
                      </p>
                      {review.sourceUrl && (
                        <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-brand-green hover:underline">
                          {review.source}
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>

            <aside className="border-t border-border pt-8 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
              <h2 className="font-display text-2xl">{t("formHeading")}</h2>
              <p className="mt-2 mb-6 text-sm leading-relaxed text-muted-foreground">
                {t("formDescription")}
              </p>
              <ReviewForm />
            </aside>
          </div>
        </div>
        {reviewsJsonLd && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(reviewsJsonLd) }} />
        )}
      </main>

      <Footer destinations={destinations} siteSettings={siteSettings} locale={locale} />
    </div>
  )
}
