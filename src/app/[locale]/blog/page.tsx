import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import PageHeader from "@/components/general/page-header"
import BlogGrid from "@/components/blog/blog-grid"
import {
  getPosts,
  getDestinations,
  getSiteSettings,
  type Post,
  type Destination,
  type SiteSettings,
} from "@/lib/sanity/fetch"
import { getLocale, getTranslations } from "next-intl/server"
import { localizedAlternates } from "@/lib/i18n/metadata"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const [t, locale] = await Promise.all([
    getTranslations("blog"),
    getLocale(),
  ])
  return {
    alternates: localizedAlternates(locale, "/blog"),
    title: t("heading"),
    description: t("description"),
    openGraph: {
      url: `/${locale}/blog`,
      title: t("heading"),
      description: t("description"),
      images: [{ url: "/hero7.jpg", width: 1200, height: 630, alt: "FreeGo Tours Travel Blog" }],
    },
    twitter: {
      title: t("heading"),
      description: t("description"),
      images: ["/hero7.jpg"],
    },
  }
}

export default async function BlogPage() {
  const [posts, destinations, siteSettings, locale, t, tCommon] =
    await Promise.all([
      getPosts().catch((): Post[] => []),
      getDestinations().catch((): Destination[] => []),
      getSiteSettings().catch((): SiteSettings | null => null),
      getLocale(),
      getTranslations("blog"),
      getTranslations("common"),
    ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="dark" />

      <PageHeader
        eyebrow={t("label")}
        heading={t("heading")}
        description={t("description")}
        image="/hero7.jpg"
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
          <BlogGrid posts={posts} />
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
