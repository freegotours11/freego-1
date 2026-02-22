import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import Discover from "@/components/landing/discover"
import Footer from "@/components/landing/footer"
import WhatToDo from "@/components/landing/what-to-do"
import FixedAd from "@/components/landing/fixed-ad"
import BestSellerDrawer from "@/components/landing/best-seller-drawer"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import { CustomerReviews } from "@/components/landing/customer-reviews"
import Pattern from "@/components/general/pattern"
import {
  getDestinations,
  getActivities,
  getTestimonials,
  getInsiderPickPackages,
  getPackages,
  getAboutUs,
  getPartners,
  getBestSellerPackages,
  type Destination,
  type Activity,
  type Testimonial,
  type Package,
  type AboutUsData,
  type Partner,
} from "@/lib/sanity/fetch"
import Banner from "@/components/landing/banner"

export const dynamic = "force-dynamic"

export default async function Home() {
  const [
    destinations,
    activities,
    testimonials,
    insiderPickPackages,
    packages,
    aboutUs,
    partners,
    bestSellers,
  ] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getActivities().catch((): Activity[] => []),
    getTestimonials().catch((): Testimonial[] => []),
    getInsiderPickPackages().catch((): Package[] => []),
    getPackages().catch((): Package[] => []),
    getAboutUs().catch((): AboutUsData | null => null),
    getPartners().catch((): Partner[] => []),
    getBestSellerPackages().catch((): Package[] => []),
  ])

  return (
    <div className="h-screen w-full">
      <Navbar />
      <FixedAd />
      <BestSellerDrawer bestSellers={bestSellers} />
      <Hero />
      <div className="bg-[#dfe1d4] relative">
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
          <Partners partners={partners} />
          <AboutUs data={aboutUs} />
        </div>
      </div>
      <Pattern rotate={false} />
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
          <WhereToGo destinations={destinations} />
          <Discover packages={packages} />
        </div>
      </div>
      <Pattern rotate={true} />
      {/* <WhatToDo activities={activities} /> */}
      <InsiderPicks packages={insiderPickPackages} />
      <CustomerReviews testimonials={testimonials} />
      <Banner />
      <Footer />
    </div>
  )
}
