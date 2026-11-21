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
import { getLocale, getTranslations } from "next-intl/server"
import { localizedAlternates } from "@/lib/i18n/metadata"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const [t, locale] = await Promise.all([
    getTranslations("destinationsPage"),
    getLocale(),
  ])
  return {
    alternates: localizedAlternates(locale, "/destinations"),
    title: t("heading"),
    description: t("description"),
    openGraph: {
      url: `/${locale}/destinations`,
      title: t("heading"),
      description: t("description"),
      images: [{ url: "/aswan.png", width: 1200, height: 630, alt: "Egypt Destinations — FreeGo Tours" }],
    },
    twitter: {
      title: t("heading"),
      description: t("description"),
      images: ["/aswan.png"],
    },
  }
}

export default async function DestinationsPage() {
  const [destinations, siteSettings, locale, t, tCommon] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getSiteSettings().catch((): SiteSettings | null => null),
    getLocale(),
    getTranslations("destinationsPage"),
    getTranslations("common"),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      <PageHeader
        eyebrow={t("label")}
        heading={t("heading")}
        description={t("description")}
        image="/aswan.png"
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
