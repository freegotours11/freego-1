import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import Discover from "@/components/landing/discover"
import Footer from "@/components/landing/footer"
import WhatToDo from "@/components/landing/what-to-do"
import FixedAd from "@/components/landing/fixed-ad"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import { CustomerReviews } from "@/components/landing/customer-reviews"
import Pattern from "@/components/general/pattern"
import {
  getDestinations,
  getActivities,
  getTestimonials,
  getInsiderPicks,
  getDiscoverItems,
  getAboutUs,
  getPartners,
  type Destination,
  type Activity,
  type Testimonial,
  type InsiderPick,
  type DiscoverItem,
  type AboutUsData,
  type Partner,
} from "@/lib/sanity/fetch"

export const dynamic = "force-dynamic"

export default async function Home() {
  const [
    destinations,
    activities,
    testimonials,
    insiderPicks,
    discoverItems,
    aboutUs,
    partners,
  ] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getActivities().catch((): Activity[] => []),
    getTestimonials().catch((): Testimonial[] => []),
    getInsiderPicks().catch((): InsiderPick[] => []),
    getDiscoverItems().catch((): DiscoverItem[] => []),
    getAboutUs().catch((): AboutUsData | null => null),
    getPartners().catch((): Partner[] => []),
  ])

  return (
    <div className="h-screen w-full">
      <Navbar />
      <FixedAd />
      <Hero />
      <div className="bg-[#f0ede8]">
        <Partners partners={partners} />
        <AboutUs data={aboutUs} />
      </div>
      <Pattern />
      <WhereToGo destinations={destinations} />
      {/* <CallToAction /> */}
      <Discover discoverItems={discoverItems} />
      <WhatToDo activities={activities} />
      <InsiderPicks insiderPicks={insiderPicks} />
      {/* <Banner /> */}
      <CustomerReviews testimonials={testimonials} />
      <Footer />
    </div>
  )
}
