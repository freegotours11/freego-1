"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import Image from "next/image"

const companyLinks = [
  { name: "About Us", href: "#" },
  { name: "FreeGo Philanthropy", href: "#" },
  { name: "Press", href: "#" },
  { name: "Careers", href: "#" },
  { name: "Contact Us", href: "#" },
]

const servicesLinks = [
  { name: "Travel Brochures", href: "#" },
  { name: "Guest Protection Program", href: "#" },
  { name: "FreeGo App", href: "#" },
  { name: "Trade Hub", href: "#" },
  { name: "Partner Portal", href: "#" },
]

const policiesLinks = [
  { name: "Booking Terms and Conditions", href: "#" },
  { name: "Terms of Use", href: "#" },
  { name: "Cookie Preferences", href: "#" },
  { name: "Privacy Policy", href: "#" },
  { name: "Data Processing Agreement", href: "#" },
]

export default function Footer() {
  const [isTravelAdvisor, setIsTravelAdvisor] = useState(false)

  return (
    <footer className="bg-black text-white py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Side - Logo and Newsletter */}
          <div className="flex flex-col gap-8">
            {/* Logo */}
            <div className="flex items-start gap-6">
              <Image
                src="/logo-vertical.png"
                alt="Freego Logo"
                width={80}
                height={80}
                className="h-20 w-auto invert"
              />
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl md:text-3xl font-serif">
                  Find your next adventure
                </h3>
                <p className="text-sm text-white/70">
                  FreeGo&apos;s newsletter is packed with inspiration for your
                  next trip.
                </p>
              </div>
            </div>

            {/* Newsletter Form */}
            <form className="flex flex-col gap-4 max-w-md">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="text"
                  placeholder="First Name*"
                  className="bg-transparent border-white/30 text-white placeholder:text-white/50 focus:border-white"
                />
                <Input
                  type="text"
                  placeholder="Last Name*"
                  className="bg-transparent border-white/30 text-white placeholder:text-white/50 focus:border-white"
                />
              </div>

              {/* Email Field */}
              <Input
                type="email"
                placeholder="E-mail Address*"
                className="bg-transparent border-white/30 text-white placeholder:text-white/50 focus:border-white"
              />

              {/* Travel Advisor Toggle */}
              <div className="flex items-center gap-6 py-2">
                <span className="text-sm text-white/70 uppercase tracking-wider">
                  Are you a travel advisor?
                </span>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="travelAdvisor"
                      checked={isTravelAdvisor}
                      onChange={() => setIsTravelAdvisor(true)}
                      className="w-4 h-4 accent-white"
                    />
                    <span className="text-sm">YES</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="travelAdvisor"
                      checked={!isTravelAdvisor}
                      onChange={() => setIsTravelAdvisor(false)}
                      className="w-4 h-4 accent-white"
                    />
                    <span className="text-sm">NO</span>
                  </label>
                </div>
              </div>

              {/* Terms Text */}
              <p className="text-xs text-white/50">
                By entering your email, you agree to our{" "}
                <a href="#" className="underline hover:text-white">
                  Terms of Use
                </a>{" "}
                and{" "}
                <a href="#" className="underline hover:text-white">
                  Privacy Policy
                </a>
                , including receipt of emails and promotions.
              </p>

              {/* Subscribe Button */}
              <Button
                type="submit"
                variant="outline"
                className="w-full md:w-auto border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors uppercase tracking-wider font-semibold py-6"
              >
                Subscribe
              </Button>
            </form>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="#"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-white/70 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Side - Footer Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6">
            {/* Company Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                Company
              </h4>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                Services
              </h4>
              <ul className="flex flex-col gap-3">
                {servicesLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies and Legal Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                Policies and Legal
              </h4>
              <ul className="flex flex-col gap-3">
                {policiesLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-sm text-white/50 text-center">
            © {new Date().getFullYear()} FreeGo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
