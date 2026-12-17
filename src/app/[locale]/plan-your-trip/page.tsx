import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import PlanTripForm, { type PlanTripDestinationOption } from "@/components/general/plan-trip-form"
import { getDestinations } from "@/lib/sanity/fetch"
import { getLocale, getTranslations } from "next-intl/server"
import { localizedField } from "@/lib/i18n/localized-field"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/i18n/metadata"
import { serializeJsonLd } from "@/lib/utils"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const [t, locale] = await Promise.all([
    getTranslations("planTrip"),
    getLocale(),
  ])
  return pageMetadata({
    locale,
    path: "/plan-your-trip",
    title: t("heading"),
    description: t("description"),
    image: "/hero3.jpg",
  })
}

export default async function PlanYourTripPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>
}) {
  const { destination } = await searchParams
  const locale = await getLocale()
  const [t, tCommon] = await Promise.all([
    getTranslations("planTrip"),
    getTranslations("common"),
  ])

  const destinations = await getDestinations().catch(() => [])

  const options: PlanTripDestinationOption[] = destinations
    .filter((d) => d.slug?.current)
    .map((d) => ({ slug: d.slug!.current, label: localizedField(d, "title", locale) }))

  const preselectedSlug = options.find((o) => o.slug === destination)?.slug

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd(locale, [
              { name: tCommon("home"), path: "/" },
              { name: t("heading"), path: "/plan-your-trip" },
            ]),
          ),
        }}
      />
      <Navbar variant="solid" />

      <div className="flex-1 relative">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "url('/pattern-bg2.webp')",
            backgroundSize: "200px",
            backgroundRepeat: "repeat",
            opacity: 0.03,
            zIndex: 0,
          }}
        />
        <main className="relative z-10 max-w-2xl mx-auto w-full px-4 md:px-8 pt-32 pb-20">
          <div className="text-center mb-8">
            <p className="font-tagline text-sm text-brand-green mb-2">{t("eyebrow")}</p>
            <h1 className="font-display text-3xl md:text-5xl mb-3">{t("heading")}</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">{t("description")}</p>
          </div>

          <h2 className="font-display text-2xl md:text-3xl mb-4 text-center">
            {t("formHeading")}
          </h2>

          <PlanTripForm
            variant="page"
            hideHeader
            destinations={options}
            preselectedSlug={preselectedSlug}
          />
        </main>
      </div>

      <Footer destinations={destinations} locale={locale} />
    </div>
  )
}
