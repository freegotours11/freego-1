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
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("blog"),
    getLocale(),
  ])
  return pageMetadata({
    locale,
    path: "/blog",
    title: t("heading"),
    description: t("description"),
    image: "/hero7.jpg",
  })
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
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
      <Navbar />

      <PageHeader
        path="/blog"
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
