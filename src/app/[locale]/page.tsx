import nextDynamic from "next/dynamic"
import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import Discover from "@/components/landing/discover"
import Footer from "@/components/landing/footer"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import DeferredBg from "@/components/general/deferred-bg"

const FixedAd = nextDynamic(() => import("@/components/landing/fixed-ad"))
const BestSellerDrawer = nextDynamic(() => import("@/components/landing/best-seller-drawer"))
const CustomerReviews = nextDynamic(
  () => import("@/components/landing/customer-reviews").then((mod) => ({ default: mod.CustomerReviews })),
)
const Banner = nextDynamic(() => import("@/components/landing/banner"))
import {
  getDestinations,
  getTestimonials,
  getInsiderPickPackages,
  getFeaturedPackages,
  getAboutUs,
  getPartners,
  getBestSellerPackages,
  getSiteSettings,
  getHeroSection,
  getCategories,
  type Destination,
  type Testimonial,
  type Package,
  type AboutUsData,
  type Partner,
  type SiteSettings,
  type HeroSectionData,
  type Category,
} from "@/lib/sanity/fetch"
// Banner is dynamically imported above
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"
import { clipText } from "@/lib/utils"

export const revalidate = 3600

const MAX_INSIDER_PICKS = 5

// Cards clamp the excerpt to two lines, so only a short version is sent to the browser.
function forCards(packages: Package[]): Package[] {
  return packages.map((p) => ({
    ...p,
    // Cards show the excerpt only; the rich-text description in five languages stays on the server.
    description: undefined,
    description_ar: undefined,
    description_es: undefined,
    description_fr: undefined,
    description_de: undefined,
    excerpt: clipText(p.excerpt),
    excerpt_ar: clipText(p.excerpt_ar),
  }))
}

// The homepage components never read the SEO fields, and the English page never reads
// the Arabic description (localizedField only falls back from Arabic to English), so
// they are left out of the data sent to the browser.
function forHomepage(destinations: Destination[], locale: string): Destination[] {
  return destinations.map(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ({ seoTitle, seoTitle_ar, seoDescription, seoDescription_ar, _updatedAt, ...d }) =>
      locale === "ar" ? d : { ...d, description_ar: undefined },
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("metadata"),
    getLocale(),
  ])
  return {
    ...pageMetadata({
      locale,
      path: "/",
      title: t("title"),
      description: t("description"),
      imageAlt: "FreeGo Tours — Egypt Travel Experiences",
    }),
    title: { absolute: t("title") },
  }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [
    allDestinations,
    testimonials,
    insiderPickPackages,
    featured,
    aboutUs,
    partners,
    bestSellers,
    siteSettings,
    heroData,
    categories,
    locale,
  ] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getTestimonials().catch((): Testimonial[] => []),
    getInsiderPickPackages().catch((): Package[] => []),
    getFeaturedPackages().catch((): Package[] => []),
    getAboutUs().catch((): AboutUsData | null => null),
    getPartners().catch((): Partner[] => []),
    getBestSellerPackages().catch((): Package[] => []),
    getSiteSettings().catch((): SiteSettings | null => null),
    getHeroSection().catch((): HeroSectionData | null => null),
    getCategories().catch((): Category[] => []),
    getLocale(),
  ])

  const destinations = forHomepage(allDestinations, locale)

  // Don't show the same trips twice on one page: Insider Picks skips anything
  // already in the Popular Trips carousel, as long as at least 3 picks remain.
  const discoverPackages = featured.length > 0 ? featured : bestSellers
  const discoverIds = new Set(discoverPackages.map((p) => p._id))
  const uniquePicks = insiderPickPackages.filter((p) => !discoverIds.has(p._id))
  const insiderPicks = forCards(
    (uniquePicks.length >= 3 ? uniquePicks : insiderPickPackages).slice(0, MAX_INSIDER_PICKS),
  )

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <FixedAd siteSettings={siteSettings} locale={locale} />
      <BestSellerDrawer bestSellers={forCards(bestSellers)} locale={locale} />
      <main>
      <Hero heroData={heroData} categories={categories} destinations={destinations} locale={locale} />
      {/* <Pattern rotate={false} /> */}
      <div className="bg-background relative">
        <DeferredBg src="/pattern-bg2.webp" />
        <div className="relative z-10">
          <WhereToGo destinations={destinations} locale={locale} />
          <Discover packages={discoverPackages} locale={locale} />
        </div>
      </div>
      <div className="bg-brand-cream relative">
        <DeferredBg src="/pattern-bg.webp" />
        <div className="relative z-10">
          <InsiderPicks packages={insiderPicks} locale={locale} />
          <AboutUs data={aboutUs} locale={locale} />
          <Partners partners={partners} />
        </div>
      </div>

      {/* <Pattern rotate={true} /> */}

      <CustomerReviews testimonials={testimonials} locale={locale} />
      <Banner siteSettings={siteSettings} locale={locale} />
      </main>
      <Footer
        destinations={destinations}
        siteSettings={siteSettings}
        locale={locale}
      />
    </div>
  )
}
