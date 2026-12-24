"use client"

import { DEFAULT_PHONE, whatsappDigits } from "@/lib/contact"
import { useEffect, useRef } from "react"
import { Facebook, Instagram, Mail, MessageCircle, Phone, Star } from "lucide-react"
import { IconBrandTiktok } from "@tabler/icons-react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import type { Destination, SiteSettings } from "@/lib/sanity/fetch"
import { useTranslations } from "next-intl"
import { whatsappUrl } from "@/lib/contact"
import { localizedField } from "@/lib/i18n/localized-field"
import { urlForSized } from "@/lib/sanity/image"
import NewsletterForm from "@/components/general/newsletter-form"
import { useFooterCategories, useLegalLine, useSocialLinks } from "@/components/landing/footer-categories"
import { destinationHref } from "@/lib/superseded-listings"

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
  const socialLinks = useSocialLinks()
  const legalLine = useLegalLine()
  const tCommon = useTranslations("common")
  const categories = useFooterCategories()
  const reviewsWidgetRef = useRef<HTMLDivElement>(null)
  const tripAdvisorWidgetRef = useRef<HTMLDivElement>(null)

  const email = siteSettings?.email || "info@freegotours.com"
  const phone = siteSettings?.phone || DEFAULT_PHONE
  const whatsappNumber = whatsappDigits(siteSettings?.whatsappNumber)
  const facebookUrl =
    siteSettings?.facebookUrl ||
    "https://www.facebook.com/free.go.tours/"
  const instagramUrl =
    siteSettings?.instagramUrl || "https://www.instagram.com/free_go_tours/"
  
  const tiktokUrl = siteSettings?.tiktokUrl || "https://www.tiktok.com/@freegotours"

  const qrLabel = siteSettings ? localizedField(siteSettings, "qrCodeLabel", locale) : undefined
  const qrLink = siteSettings?.qrCodeLink || whatsappUrl(whatsappNumber, tCommon("whatsappHello"))

  useEffect(() => {
    const container = reviewsWidgetRef.current
    if (!container) return

    let cancelled = false
    let loadHandler: (() => void) | undefined
    let idleHandle: number | undefined
    let usingIdleCallback = false

    const appendScript = () => {
      if (
        cancelled ||
        !container.isConnected ||
        container.querySelector("#wetravel_review_widget")
      ) {
        return
      }

      const script = document.createElement("script")
      script.id = "wetravel_review_widget"
      script.src = "https://cdn.wetravel.com/widgets/embed_reviews.js"
      script.async = true
      script.setAttribute("data-env", "https://www.wetravel.com")
      script.setAttribute("data-version", "v0.3")
      script.setAttribute("data-userslug", "free-go-tours")
      script.setAttribute("data-uid", "2881194")
      script.setAttribute("data-showstars", "true")
      script.setAttribute("data-showcount", "true")
      script.setAttribute("data-name", "WeTravel Review Widget")
      script.onerror = () => {
        console.error("Failed to load the WeTravel review widget.")
      }

      container.appendChild(script)
    }

    const scheduleScript = () => {
      if (cancelled) return

      if (typeof window.requestIdleCallback === "function") {
        usingIdleCallback = true
        idleHandle = window.requestIdleCallback(appendScript)
      } else {
        idleHandle = window.setTimeout(appendScript, 0)
      }
    }

    const waitForPageLoad = () => {
      if (document.readyState === "complete") {
        scheduleScript()
        return
      }

      loadHandler = scheduleScript
      window.addEventListener("load", scheduleScript, { once: true })
    }

    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver === "undefined") {
      waitForPageLoad()
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          observer?.disconnect()
          waitForPageLoad()
        },
        { rootMargin: "300px" },
      )
      observer.observe(container)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      if (loadHandler) window.removeEventListener("load", loadHandler)
      if (idleHandle !== undefined) {
        if (usingIdleCallback) {
          window.cancelIdleCallback?.(idleHandle)
        } else {
          window.clearTimeout(idleHandle)
        }
      }
    }
  }, [])

  // The TripAdvisor badge below is static markup in TripAdvisor's own colors,
  // always reading "Recommended on Tripadvisor". TripAdvisor's "rated" widget
  // script used to replace it a moment after load with a "Rated on" badge, so
  // visitors saw one badge and then the other.

  return (
    <footer id="site-footer" className="bg-black pt-32 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_0.9fr] lg:gap-10">
          {/* Left Side - Logo and description */}
          <div className="flex flex-col gap-6">
            {/* Logo */}
            <div className="flex flex-col items-start gap-4">
              {/* The badge plus a white wordmark: the grey wordmark in logo-full.png
                  can't be read on the black footer. */}
              <span className="flex items-center gap-3">
                <span className="seasonal-logo">
                  <Image
                    src="/logo.webp"
                    alt=""
                    width={128}
                    height={128}
                    className="h-16 w-auto"
                  />
                </span>
                <span className="font-display text-xl text-white">FreeGo Tours</span>
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl md:text-3xl">
                  {t("findAdventure")}
                </h3>
                <p className="text-sm text-white/80">
                  {t("companyDescription")}
                </p>
                <NewsletterForm />
              </div>
            </div>
          </div>
          <>
              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {t("explore")}
                </h4>
                <nav aria-label={t("explore")} className="flex flex-col items-start gap-3 text-sm">
                  <Link
                    href="/plan-your-trip"
                    className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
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
                  <Link href="/experiences" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("allTours")}
                  </Link>
                  <Link href="/extras" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("extras")}
                  </Link>
                  <Link href="/blog" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("blog")}
                  </Link>
                  <Link href="/eclipse-2027" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("eclipse")}
                  </Link>
                  <Link href="/tour-operators" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("tourOperators")}
                  </Link>
                  <Link href="/contact" className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black">
                    {t("contactUs")}
                  </Link>
                </nav>
                {categories.length > 0 && (
                  <nav aria-label={t("tourTypes")} className="mt-2 flex flex-col items-start gap-2 text-sm">
                    <h4 className="mb-1 text-sm font-semibold uppercase tracking-wider text-white">
                      {t("tourTypes")}
                    </h4>
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/categories/${category.slug}`}
                        className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      >
                        {category.label}
                      </Link>
                    ))}
                  </nav>
                )}
              </div>

              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {t("destinations")}
                </h4>
                <div className="flex flex-col gap-y-2 text-sm text-white/80">
                  {destinations.slice(0, 5).map((dest) => (
                    <div key={dest._id}>
                      {dest.slug?.current ? (
                        <Link
                          href={destinationHref(dest.slug.current)}
                          className="rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                        >
                          {localizedField(dest, "title", locale)}
                        </Link>
                      ) : (
                        <span>{localizedField(dest, "title", locale)}</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex w-full flex-col items-start gap-1">
                  <div
                    ref={reviewsWidgetRef}
                    className="flex h-[75px] w-full justify-start overflow-hidden [&_iframe]:!h-[69px] [&_iframe]:!max-w-full"
                  />
                  <a
                    href="https://search.google.com/local/reviews?placeid=ChIJnaUjayVlNhQR6SI4GTYux_8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-2 flex h-[69px] w-[202px] max-w-full items-center gap-3 rounded-lg border border-[#dadce0] bg-white px-3 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
                  >
                    <Image
                      src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                      alt="Google"
                      width={36}
                      height={36}
                      className="size-9 shrink-0"
                      unoptimized
                    />
                    <span className="flex min-w-0 flex-col leading-tight">
                      <span className="truncate text-xs font-medium text-[#3c4043]">{t("googleReviews")}</span>
                      <span dir="ltr" className="mt-1 flex items-center gap-1.5">
                        <span className="text-lg font-bold text-[#e7711b]">5.0</span>
                        <span className="flex gap-0.5">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} aria-hidden="true" className="size-4 fill-[#fbbc04] text-[#fbbc04]" />
                          ))}
                        </span>
                      </span>
                    </span>
                  </a>
                  <div
                    ref={tripAdvisorWidgetRef}
                    className="flex w-full justify-start"
                  >
                    <div
                      id="TA_rated671"
                      className="TA_rated h-[69px] w-[202px] max-w-full overflow-hidden rounded-lg bg-[#34e0a1]"
                    >
                      <ul
                        id="3V2ygor9Ff"
                        className="TA_links iyubWj9 !m-0 !flex !h-full !list-none !items-center !justify-center !p-0"
                      >
                        <li id="u5zau4" className="df8N5nnThEiL !list-none">
                          <a
                            className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center text-[#15352f]"
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://www.tripadvisor.com/Attraction_Review-g294204-d34734666-Reviews-Free_Go_Tours-Aswan_Aswan_Governorate_Nile_River_Valley.html"
                          >
                            <span className="text-xs font-medium">
                              {t("findUsOn")}
                            </span>
                            <span className="flex items-center gap-2 text-lg font-bold">
                              <Image
                                src="https://www.tripadvisor.com/img/cdsi/img2/badges/ollie-11424-2.gif"
                                alt="TripAdvisor"
                                width={46}
                                height={30}
                                className="!h-[30px] !w-[46px]"
                                unoptimized
                              />
                              Tripadvisor
                            </span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {t("contact")}
                </h4>
                <ul className="flex flex-col items-start gap-3 text-sm text-white/80">
                  <li>
                    <a
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      href={`mailto:${email}`}
                      aria-label={`${t("email")}: ${email}`}
                    >
                      <Mail aria-hidden="true" className="size-4 shrink-0 text-brand-peach" />
                      <span dir="ltr">{email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      href={`tel:${phone}`}
                      aria-label={`${t("phone")}: ${phone}`}
                    >
                      <Phone aria-hidden="true" className="size-4 shrink-0 text-brand-peach" />
                      <span dir="ltr">{phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      href={whatsappUrl(whatsappNumber, tCommon("whatsappHello"))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-brand-peach" />
                      {t("whatsApp")}
                    </a>
                  </li>
                  {siteSettings?.qrCode && (
                    <li className="pt-4">
                      <a
                        href={qrLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-col items-start gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      >
                        <Image
                          src={urlForSized(siteSettings.qrCode, 256, 256)}
                          alt={qrLabel || "QR code"}
                          width={120}
                          height={120}
                          className="rounded-lg bg-white p-2"
                        />
                        {qrLabel && (
                          <span className="text-sm text-white/80">{qrLabel}</span>
                        )}
                      </a>
                    </li>
                  )}
                  <li className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      aria-label="Facebook"
                    >
                      <Facebook className="size-6" />
                    </a>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      aria-label="Instagram"
                    >
                      <Instagram className="size-6" />
                    </a>
                    <a
                      href={tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                      aria-label="TikTok"
                    >
                      <IconBrandTiktok aria-hidden="true" className="size-6" />
                    </a>
                    {socialLinks.map(
                      (link) =>
                        link.url && (
                          <a
                            key={link._key}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-sm text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                          >
                            {link.label}
                          </a>
                        ),
                    )}
                  </li>
                </ul>
              </div>
          </>
        </div>

        {/* Copyright */}
        {legalLine && <p className="border-t border-white/10 pt-4 text-center text-xs text-white/70">{legalLine}</p>}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <p className="text-sm text-white/70 text-center">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  )
}