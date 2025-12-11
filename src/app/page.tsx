"use client"

import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import { navItems } from "@/data"

export default function Home() {
  return (
    <div className="h-screen">
      <Navbar navItems={navItems} />
      <Hero />
      <div className="h-[1000px]"></div>
    </div>
  )
}
