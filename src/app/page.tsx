import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import Discover from "@/components/landing/discover"
import Footer from "@/components/landing/footer"
import FixedAd from "@/components/landing/fixed-ad"
import BestSellerDrawer from "@/components/landing/best-seller-drawer"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import { CustomerReviews } from "@/components/landing/customer-reviews"
import Pattern from "@/components/general/pattern"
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
import Banner from "@/components/landing/banner"
import { getLocale, getTranslations } from "next-intl/server"

export const dynamic = "force-dynamic"

export async function generateMetadata() {
  const t = await getTranslations("metadata")
  return {
    title: { absolute: t("title") },
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      images: [{ url: "/hero3.jpg", width: 1200, height: 630, alt: "FreeGo Tours — Egypt Travel Experiences" }],
    },
    twitter: {
      title: t("title"),
      description: t("description"),
      images: ["/hero3.jpg"],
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
    <div className="h-screen w-full">
      <Navbar />
      <FixedAd siteSettings={siteSettings} locale={locale} />
      <BestSellerDrawer bestSellers={bestSellers} locale={locale} />
      <Hero heroData={heroData} categories={categories} destinations={destinations} locale={locale} />
      {/* <Pattern rotate={false} /> */}
      <div className="bg-background relative">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "url('/pattern-bg2.png')",
            backgroundSize: "200px",
            backgroundRepeat: "repeat",
            opacity: 0.03,
            zIndex: 0,
          }}
        />
        <div className="relative z-10">
          <WhereToGo destinations={destinations} locale={locale} />
          <Discover packages={packages} locale={locale} />
        </div>
      </div>
      <div className="bg-brand-cream relative">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "url('/pattern-bg.png')",
            backgroundSize: "200px",
            backgroundRepeat: "repeat",
            opacity: 0.03,
            zIndex: 0,
          }}
        />
        <div className="relative z-10">
          <InsiderPicks packages={insiderPickPackages} locale={locale} />
          <AboutUs data={aboutUs} locale={locale} />
          <Partners partners={partners} />
        </div>
      </div>

      {/* <Pattern rotate={true} /> */}

      <CustomerReviews testimonials={testimonials} locale={locale} />
      <Banner siteSettings={siteSettings} locale={locale} />
      <Footer
        destinations={destinations}
        siteSettings={siteSettings}
        locale={locale}
      />
    </div>
  )
}
