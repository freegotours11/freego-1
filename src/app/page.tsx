"use client"

import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import Banner from "@/components/landing/banner"
import Discover from "@/components/landing/discover"
import Footer from "@/components/landing/footer"
import WhatToDo from "@/components/landing/what-to-do"
import CallToAction from "@/components/landing/call-to-action"
import FixedAd from "@/components/landing/fixed-ad"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import { CustomerReviews } from "@/components/landing/customer-reviews"
export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <div className="h-screen">
      <Navbar />
      <FixedAd />
      <Hero />
      <Partners />
      <AboutUs />
      <WhereToGo />
      {/* <CallToAction /> */}
      <Discover />
      <WhatToDo />
      <InsiderPicks />
      {/* <Banner /> */}
      <CustomerReviews />
      <Footer />
    </div>
  )
}
