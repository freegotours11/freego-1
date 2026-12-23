import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations, getSiteSettings, getPackages } from "@/lib/sanity/fetch"
import { PackageCard } from "@/components/packages/package-card"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"
import { enquiryRef, whatsappUrl } from "@/lib/contact"
import { localizedField } from "@/lib/i18n/localized-field"
import { clipText } from "@/lib/utils"

export const revalidate = 3600

const SLUGS = ["total-solar-eclipse-2027-luxor-tour", "solar-eclipse-2027-nile-cruise"]

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("eclipsePage")
  return pageMetadata({ locale, path: "/eclipse-2027", title: t("title"), description: t("intro") })
}

export default async function EclipsePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("eclipsePage")
  const [destinations, settings, packages] = await Promise.all([
    getDestinations().catch(() => []),
    getSiteSettings().catch(() => null),
    getPackages().catch(() => []),
  ])
  const trips = SLUGS.flatMap((slug) => packages.filter((p) => p.slug?.current === slug))
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="solid" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-28 pb-16">
        <h1 className="font-display text-3xl md:text-4xl mb-4">{t("title")}</h1>
        <p className="mb-6 max-w-2xl text-muted-foreground">{t("intro")}</p>
        <a
          href={whatsappUrl(settings?.whatsappNumber, t("whatsappMessage", { ref: enquiryRef(locale, "eclipse-2027") }))}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex min-h-12 items-center rounded-full bg-brand-green-solid px-6 font-semibold text-white"
        >
          {t("ask")}
        </a>
        <div className="grid gap-6 md:grid-cols-2">
          {trips.map((p) => (
            <PackageCard
              key={p._id}
              pkg={{ ...p, description: undefined, excerpt: clipText(localizedField(p, "excerpt", "en")) }}
              locale={locale}
              layout="grid"
            />
          ))}
        </div>
      </main>
      <Footer destinations={destinations} siteSettings={settings} locale={locale} />
    </div>
  )
}
