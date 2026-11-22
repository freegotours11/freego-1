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
  getPackages,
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
import { getLocale, getTranslations } from "next-intl/server"
import { localizedAlternates } from "@/lib/i18n/metadata"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const [t, locale] = await Promise.all([
    getTranslations("metadata"),
    getLocale(),
  ])
  return {
    alternates: localizedAlternates(locale, "/"),
    title: { absolute: t("title") },
    description: t("description"),
    openGraph: {
      url: `/${locale}`,
      title: t("title"),
      description: t("description"),
      images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "FreeGo Tours — Egypt Travel Experiences" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/social-share.jpg"],
    },
  }
}

export default async function Home() {
  const [
    destinations,
    testimonials,
    insiderPickPackages,
    packages,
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
    getPackages().catch((): Package[] => []),
    getAboutUs().catch((): AboutUsData | null => null),
    getPartners().catch((): Partner[] => []),
    getBestSellerPackages().catch((): Package[] => []),
    getSiteSettings().catch((): SiteSettings | null => null),
    getHeroSection().catch((): HeroSectionData | null => null),
    getCategories().catch((): Category[] => []),
    getLocale(),
  ])

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <FixedAd siteSettings={siteSettings} locale={locale} />
      <BestSellerDrawer bestSellers={bestSellers} locale={locale} />
      <main>
      <Hero heroData={heroData} categories={categories} destinations={destinations} locale={locale} />
      {/* <Pattern rotate={false} /> */}
      <div className="bg-background relative">
        <DeferredBg src="/pattern-bg2.webp" />
        <div className="relative z-10">
          <WhereToGo destinations={destinations} locale={locale} />
          <Discover packages={packages} locale={locale} />
        </div>
      </div>
      <div className="bg-brand-cream relative">
        <DeferredBg src="/pattern-bg.webp" />
        <div className="relative z-10">
          <InsiderPicks packages={insiderPickPackages} locale={locale} />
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
