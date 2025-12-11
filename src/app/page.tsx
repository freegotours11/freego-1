"use client"

import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"

export default function Home() {
  return (
    <div className="h-screen">
      <Navbar />
      <Hero />
      <div className="h-[1000px]"></div>
    </div>
  )
}
