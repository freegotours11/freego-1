"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "../ui/button"
import { urlFor } from "@/lib/sanity/image"
import { useTranslations } from "next-intl"
import { localizedField } from "@/lib/i18n/localized-field"

/**
 * CMS links are free text: "destinations", "/experiences" or a full
 * https://www.freegotours.com/... URL. Normalise internal ones to a locale-
 * prefixed path so they never hit a redirect hop; keep external ones external.
 */
function resolveHref(raw: string, locale: string): { href: string; external: boolean } {
  let value = raw.trim()
  if (value.startsWith("#")) return { href: value, external: false }
  try {
    const url = new URL(value)
    if (!/^(www\.)?freegotours\.com$/.test(url.hostname)) return { href: value, external: true }
    value = url.pathname + url.search + url.hash
  } catch {
    // relative link
  }
  const path = value.startsWith("/") ? value : `/${value}`
  return { href: /^\/(en|ar|es|fr|de)(\/|$)/.test(path) ? path : `/${locale}${path}`, external: false }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface HeroData {
  _id?: string
  images?: any[]
  video?: any
  videoMobile?: any
  posterImage?: any
  posterImageMobile?: any
  eyebrow?: string
  eyebrow_ar?: string
  heading?: string
  heading_ar?: string
  description?: string
  description_ar?: string
  tagline?: string
  tagline_ar?: string
  cta1Label?: string
  cta1Label_ar?: string
  cta1Link?: string
  cta2Label?: string
  cta2Label_ar?: string
  cta2Link?: string
}

function getSanityImageUrl(image: any) {
  if (!image) return ""
  const builder = urlFor(image)
  return "width" in builder
    ? builder.width(1920).quality(75).auto("format").url()
    : builder.url()
}

export default function Hero({
  heroData,
  locale = "en",
}: {
  heroData?: HeroData | null
  categories?: unknown
  destinations?: unknown
  locale?: string
}) {
  const t = useTranslations("hero")
  const tNav = useTranslations("navbar")

  // أي فيديو نعرض: حسب مقاس الشاشة، مع احترام تفضيل تقليل الحركة
  const [videoMode, setVideoMode] = useState<"none" | "mobile" | "desktop">(
    "none",
  )

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)")
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)")

    const update = () => {
      if (!motionOk.matches) {
        setVideoMode("none")
        return
      }
      setVideoMode(isDesktop.matches ? "desktop" : "mobile")
    }

    // Start the video only after the page has loaded and the browser is idle, so the
    // poster, CSS and JS get the bandwidth first (improves Speed Index / LCP).
    let cancelled = false
    let idleHandle: number | undefined
    let usedIdle = false
    const start = () => {
      if (cancelled) return
      update()
      isDesktop.addEventListener("change", update)
      motionOk.addEventListener("change", update)
    }
    const schedule = () => {
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      }
      if (typeof w.requestIdleCallback === "function") {
        idleHandle = w.requestIdleCallback(start, { timeout: 2500 })
        usedIdle = true
      } else {
        idleHandle = window.setTimeout(start, 1500)
      }
    }
    if (document.readyState === "complete") {
      schedule()
    } else {
      window.addEventListener("load", schedule, { once: true })
    }

    return () => {
      cancelled = true
      window.removeEventListener("load", schedule)
      if (idleHandle !== undefined) {
        const w = window as Window & { cancelIdleCallback?: (h: number) => void }
        if (usedIdle && typeof w.cancelIdleCallback === "function") {
          w.cancelIdleCallback(idleHandle)
        } else {
          window.clearTimeout(idleHandle)
        }
      }
      isDesktop.removeEventListener("change", update)
      motionOk.removeEventListener("change", update)
    }
  }, [])

  const desktopVideo: string | undefined =
    heroData?.video?.asset?.url || undefined
  const mobileVideo: string | undefined =
    heroData?.videoMobile?.asset?.url || undefined

  const desktopPoster =
    getSanityImageUrl(heroData?.posterImage) ||
    getSanityImageUrl(heroData?.images?.[0]) ||
    "/hero1.jpg"
  const mobilePoster =
    getSanityImageUrl(heroData?.posterImageMobile) || desktopPoster

  const isMobile = videoMode === "mobile"
  const activeVideo = isMobile ? mobileVideo : desktopVideo
  const posterUrl = isMobile ? mobilePoster : desktopPoster

  const eyebrow = heroData
    ? localizedField(heroData, "eyebrow", locale) || t("eyebrow")
    : t("eyebrow")
  const heading = heroData
    ? localizedField(heroData, "heading", locale) || t("heading")
    : t("heading")
  // الوصف يظهر فقط لو مكتوب في الاستوديو
  const description = heroData
    ? localizedField(heroData, "description", locale) || ""
    : ""
  const tagline = heroData
    ? localizedField(heroData, "tagline", locale) || t("tagline")
    : t("tagline")
  const cta2Label = heroData
    ? localizedField(heroData, "cta2Label", locale) || t("cta2")
    : t("cta2")
  const cta2 = resolveHref(heroData?.cta2Link || "/plan-your-trip", locale)

  return (
    <div id="hero" className="relative w-full h-screen overflow-hidden">
      {/* الصورة: تظهر فوراً وتفضل تحت الفيديو */}
      <Image
        src={posterUrl}
        alt={heading}
        fill
        fetchPriority="high" loading="eager"
        sizes="100vw"
        quality={75}
        className="object-cover object-center"
      />

      {/* الفيديو: نسخة للديسكتوب ونسخة بورتريه للموبايل */}
      {activeVideo && videoMode !== "none" && (
        <video
          key={activeVideo}
          src={activeVideo}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/45" aria-hidden="true" />

      <div className="absolute inset-0 z-20 flex items-end justify-start md:pb-44 pb-24 px-4 pointer-events-none max-w-7xl mx-auto w-full">
        <div className="pointer-events-auto space-y-4 md:space-y-6 w-full">
          <p className="font-tagline text-sm text-brand-peach [text-shadow:0_1px_4px_rgba(0,0,0,0.6)] md:text-base">
            {eyebrow}
          </p>

          <h1 className="font-display text-white text-4xl md:text-6xl lg:text-7xl drop-shadow-2xl max-w-4xl">
            {heading}
          </h1>

          {description && (
            <p className="text-white/95 text-base md:text-lg drop-shadow-lg max-w-2xl">
              {description}
            </p>
          )}

          <p className="max-w-2xl text-base font-medium leading-relaxed text-white/95 drop-shadow-lg md:text-lg">
            {tagline}
          </p>

          <p className="max-w-2xl text-sm leading-relaxed text-white/85 drop-shadow-lg">
            {t("fixedPriceNote")}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            {(["aswan", "luxor"] as const).map((city) => (
              <a
                key={city}
                href={`#city-${city}`}
                className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-black hover:bg-white/90 md:text-base"
              >
                {tNav(city)}
              </a>
            ))}
            <Button
              variant="default"
              className="min-h-12 rounded-full bg-brand-orange-solid px-7 text-sm font-semibold text-white shadow-lg shadow-black/15 hover:bg-brand-orange-solid/90 md:text-base"
              aria-label={cta2Label}
              asChild
            >
              <a
                href={cta2.href}
                {...(cta2.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {cta2Label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}