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

export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <div className="h-screen">
      <Navbar />
      <FixedAd />
      <Hero />
      <WhereToGo />
      <CallToAction />
      <Discover />
      <WhatToDo />
      <InsiderPicks />
      <Banner />
      <Footer />
    </div>
  )
}
