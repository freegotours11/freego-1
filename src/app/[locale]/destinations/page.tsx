import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import PageHeader from "@/components/general/page-header"
import DestinationsExplorer from "@/components/destinations/destinations-explorer"
import {
  getDestinations,
  getSiteSettings,
  type Destination,
  type SiteSettings,
} from "@/lib/sanity/fetch"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("destinationsPage"),
    getLocale(),
  ])
  return pageMetadata({
    locale,
    path: "/destinations",
    title: t("heading"),
    description: t("description"),
    image: "/aswan.webp",
  })
}

export default async function DestinationsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [destinations, siteSettings, locale, t, tCommon] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getSiteSettings().catch((): SiteSettings | null => null),
    getLocale(),
    getTranslations("destinationsPage"),
    getTranslations("common"),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        path="/destinations"
        eyebrow={t("label")}
        heading={t("heading")}
        description={t("description")}
        image="/aswan.webp"
        breadcrumbs={[{ label: tCommon("home"), href: "/" }, { label: t("heading") }]}
      />

      <div className="flex-1 relative bg-background">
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
        <main className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-16">
          <DestinationsExplorer destinations={destinations} locale={locale} />
        </main>
      </div>

      <Footer
        destinations={destinations}
        siteSettings={siteSettings}
        locale={locale}
      />
    </div>
  )
}
