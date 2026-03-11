"use client"

import { Facebook, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Destination, SiteSettings } from "@/lib/sanity/fetch"

interface FooterProps {
  destinations?: Destination[]
  siteSettings?: SiteSettings | null
}

export default function Footer({ destinations = [], siteSettings }: FooterProps) {
  const email = siteSettings?.email || "info@freegotours.com"
  const phone = siteSettings?.phone || "+201066109968"
  const whatsappNumber = siteSettings?.whatsappNumber || "201066109968"
  const facebookUrl = siteSettings?.facebookUrl || "https://www.facebook.com/profile.php?id=61572213110121"
  const instagramUrl = siteSettings?.instagramUrl || "https://www.instagram.com/free_go_tours/"

  return (
    <footer className="bg-black text-white pt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Side - Logo and description */}
          <div className="flex flex-col gap-8">
            {/* Logo */}
            <div className="flex items-start flex-col sm:flex-row gap-6">
              <Image
                src="/logo.png"
                alt="Freego Logo"
                width={80}
                height={80}
                className="h-20 w-auto"
              />
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl md:text-3xl font-serif">
                  Find your next adventure
                </h3>
                <p className="text-sm text-white/70">
                  FreeGo Tours creates curated travel experiences across Egypt,
                  operating in Cairo, Alexandria, Luxor, Aswan, the Red Sea, and
                  Marsa Alam — with a focus on authenticity, flexibility, and
                  professional service.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Destinations & Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 pb-6">
            {/* Destinations */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                Destinations
              </h4>
              <div className="text-sm text-white/70 flex flex-col gap-y-1">
                {destinations.map((dest) => (
                  <div key={dest._id}>
                    {dest.slug?.current ? (
                      <Link
                        href={`/destinations/${dest.slug.current}`}
                        className="hover:text-white transition-colors inline-block"
                      >
                        {dest.title}
                      </Link>
                    ) : (
                      <span>{dest.title}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                Contact
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#booking"
                    className="text-sm text-white/70 hover:text-white transition-colors font-medium"
                  >
                    Plan Your Trip
                  </a>
                </li>
                <li className="text-sm text-white/70">
                  <a
                    href={`mailto:${email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Email
                  </a>{" "}
                  |{" "}
                  <a
                    href={`tel:${phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Phone
                  </a>{" "}
                  |{" "}
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-4 pt-1">
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 border-t border-white/10">
          <p className="text-sm text-white/50 text-center">
            © {new Date().getFullYear()} FreeGo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
