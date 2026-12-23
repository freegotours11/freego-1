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
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("experiencesPage"),
    getLocale(),
  ])
  return pageMetadata({
    locale,
    path: "/experiences",
    title: t("heading"),
    description: t("description"),
    image: "/hero5.jpg",
  })
}

export default async function ExperiencesPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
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
      <Navbar />

      <PageHeader
        path="/experiences"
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
