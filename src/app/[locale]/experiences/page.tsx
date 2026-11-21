import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import PageHeader from "@/components/general/page-header"
import PackageExplorer from "@/components/packages/package-explorer"
import {
  getPackages,
  getDestinations,
  getSiteSettings,
  type Package,
  type Destination,
  type SiteSettings,
} from "@/lib/sanity/fetch"
import { getLocale, getTranslations } from "next-intl/server"
import { localizedAlternates } from "@/lib/i18n/metadata"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const [t, locale] = await Promise.all([
    getTranslations("experiencesPage"),
    getLocale(),
  ])
  return {
    alternates: localizedAlternates(locale, "/experiences"),
    title: t("heading"),
    description: t("description"),
    openGraph: {
      url: `/${locale}/experiences`,
      title: t("heading"),
      description: t("description"),
      images: [{ url: "/hero5.jpg", width: 1200, height: 630, alt: "Egypt Tour Experiences — FreeGo Tours" }],
    },
    twitter: {
      title: t("heading"),
      description: t("description"),
      images: ["/hero5.jpg"],
    },
  }
}

export default async function ExperiencesPage() {
  const [packages, destinations, siteSettings, locale, t, tCommon] =
    await Promise.all([
      getPackages().catch((): Package[] => []),
      getDestinations().catch((): Destination[] => []),
      getSiteSettings().catch((): SiteSettings | null => null),
      getLocale(),
      getTranslations("experiencesPage"),
      getTranslations("common"),
    ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      <PageHeader
        eyebrow={t("label")}
        heading={t("heading")}
        description={t("description")}
        image="/hero5.jpg"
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
          <PackageExplorer packages={packages} locale={locale} layout="grid" />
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
