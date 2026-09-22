"use client"

import { Facebook, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Destination, SiteSettings } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"
import { urlFor } from "@/lib/sanity/image"

interface FooterProps {
  destinations?: Destination[]
  siteSettings?: SiteSettings | null
  locale?: string
}

export default function Footer({
  destinations = [],
  siteSettings,
  locale = "en",
}: FooterProps) {
  const t = useTranslations("footer")
  const tCommon = useTranslations("common")

  const email = siteSettings?.email || "info@freegotours.com"
  const phone = siteSettings?.phone || "+201066109968"
  const whatsappNumber = siteSettings?.whatsappNumber || "201066109968"
  const facebookUrl =
    siteSettings?.facebookUrl ||
    "https://www.facebook.com/profile.php?id=61572213110121"
  const instagramUrl =
    siteSettings?.instagramUrl || "https://www.instagram.com/free_go_tours/"
    const qrLabel =
    locale === "ar" ? siteSettings?.qrCodeLabel_ar : siteSettings?.qrCodeLabel
  const qrLink = siteSettings?.qrCodeLink || `https://wa.me/${whatsappNumber}`

  return (
    <footer className="bg-black text-white pt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Side - Logo and description */}
          <div className="flex flex-col gap-8">
            {/* Logo */}
            <div className="flex items-start flex-col sm:flex-row gap-6">
              <Image
                src="/logo-full.png"
                alt="Free Go Travel & Tourism"
                width={200}
                height={120}
                className="h-24 w-auto max-w-[220px]"
              />
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl md:text-3xl">
                  {t("findAdventure")}
                </h3>
                <p className="text-sm text-white/70">
                  {t("companyDescription")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Destinations & Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 pb-6">
            {/* Destinations */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {t("destinations")}
              </h4>
              <div className="text-sm text-white/70 flex flex-col gap-y-1">
                {destinations.slice(0, 5).map((dest) => (
                  <div key={dest._id}>
                    {dest.slug?.current ? (
                      <Link
                        href={`/destinations/${dest.slug.current}`}
                        className="hover:text-white transition-colors inline-block"
                      >
                        {localizedField(dest, "title", locale)}
                      </Link>
                    ) : (
                      <span>{localizedField(dest, "title", locale)}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {t("contact")}
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#booking"
                    className="text-sm text-white/70 hover:text-white transition-colors font-medium"
                  >
                    {tCommon("planYourTrip")}
                  </a>
                </li>
                <li className="text-sm text-white/70">
                  <a
                    href={`mailto:${email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("email")}
                  </a>{" "}
                  |{" "}
                  <a
                    href={`tel:${phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("phone")}
                  </a>{" "}
                  |{" "}
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("whatsApp")}
                  </a>
                </li>
                {siteSettings?.qrCode && (
                  <li className="pt-4">
                    <a
                      href={qrLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-col items-start gap-2"
                    >
                      <Image
                        src={urlFor(siteSettings.qrCode)
                          .width(256)
                          .height(256)
                          .url()}
                        alt={qrLabel || "QR code"}
                        width={120}
                        height={120}
                        className="rounded-lg bg-white p-2"
                      />
                      {qrLabel && (
                        <span className="text-sm text-white/70">{qrLabel}</span>
                      )}
                    </a>
                  </li>
                )}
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
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <p className="text-sm text-white/50 text-center">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <a
            href="https://alefegy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/50 hover:text-white transition-colors text-center"
          >
            {t("poweredBy")}
          </a>
        </div>
      </div>
    </footer>
  )
}
