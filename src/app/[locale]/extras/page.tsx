import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations, getSiteSettings, getPackages } from "@/lib/sanity/fetch"
import { PackageCard } from "@/components/packages/package-card"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"
import { forCards } from "@/lib/for-cards"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("extrasPage")
  return pageMetadata({ locale, path: "/extras", title: t("title"), description: t("intro") })
}

export default async function ExtrasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("extrasPage")
  const [destinations, settings, packages] = await Promise.all([
    getDestinations().catch(() => []),
    getSiteSettings().catch(() => null),
    getPackages().catch(() => []),
  ])
  const extras = forCards(packages.filter((p) => p.isExtra))
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="solid" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-28 pb-16 md:px-8">
        <h1 className="font-display text-3xl md:text-4xl mb-4">{t("title")}</h1>
        <p className="mb-8 max-w-2xl text-muted-foreground">{t("intro")}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {extras.map((p) => (
            <PackageCard key={p._id} pkg={p} locale={locale} layout="grid" />
          ))}
        </div>
      </main>
      <Footer destinations={destinations} siteSettings={settings} locale={locale} />
    </div>
  )
}
