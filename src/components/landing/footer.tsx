"use client"

import { Facebook, Instagram, Star } from "lucide-react"
import { IconBrandTiktok } from "@tabler/icons-react"
import Image from "next/image"
import Link from "next/link"
import type { Destination, SiteSettings } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"
import { urlForSized } from "@/lib/sanity/image"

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
  
  const tiktokUrl = siteSettings?.tiktokUrl || "https://www.tiktok.com"

  const qrLabel =
    locale === "ar" ? siteSettings?.qrCodeLabel_ar : siteSettings?.qrCodeLabel
  const qrLink = siteSettings?.qrCodeLink || `https://wa.me/${whatsappNumber}`

  return (
    <footer className="bg-black text-white pt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)] lg:gap-16">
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
          <div className="grid grid-cols-1 gap-10 pb-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {/* Quick links */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {t("explore")}
              </h4>
              <nav aria-label={t("explore")} className="flex flex-col items-start gap-3 text-sm">
                <Link
                  href="/plan-your-trip"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {tCommon("planYourTrip")}
                </Link>
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 rounded-sm text-white transition-colors hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                >
                  <Star aria-hidden="true" className="size-4 text-brand-orange" />
                  {t("reviews")}
                </Link>
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {t("destinations")}
              </h4>
              <div className="flex flex-col gap-y-2 text-sm text-white/70">
                {destinations.slice(0, 5).map((dest) => (
                  <div key={dest._id}>
                    {dest.slug?.current ? (
                      <Link
                        href={`/destinations/${dest.slug.current}`}
                        className="inline-block transition-colors hover:text-white"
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

            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {t("contact")}
              </h4>
              <ul className="flex flex-col items-start gap-3 text-sm text-white/70">
                <li>
                  <a className="transition-colors hover:text-white" href={`mailto:${email}`}>
                    {t("email")}
                  </a>
                </li>
                <li>
                  <a className="transition-colors hover:text-white" href={`tel:${phone}`}>
                    {t("phone")}
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white"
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
                        src={urlForSized(siteSettings.qrCode, 256, 256)}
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
                    <Facebook className="size-6" />
                  </a>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="size-6" />
                  </a>
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                    aria-label="TikTok"
                  >
                    <IconBrandTiktok aria-hidden="true" className="size-6" />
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