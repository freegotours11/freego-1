import { whatsappUrl } from "@/lib/contact"
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { localizedField } from "@/lib/i18n/localized-field"
import { client } from "@/lib/sanity/client"
import { urlFor } from "@/lib/sanity/image"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations } from "@/lib/sanity/fetch"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import {
  Phone,
  MessageCircle,
  Mail,
  Clock,
  MapPin,
  Facebook,
  Instagram,
  ArrowRight,
} from "lucide-react"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

const QUERY = `{
  "page": *[_id == "contactPage"][0]{
    heading, heading_ar, subheading, subheading_ar,
    address, address_ar, workingHours, workingHours_ar,
    mapEmbedUrl, showQrCode
  },
  "settings": *[_id == "siteSettings"][0]{
    email, phone, whatsappNumber,
    facebookUrl, instagramUrl, tiktokUrl,
    qrCode, qrCodeLabel, qrCodeLabel_ar, qrCodeLabel_es, qrCodeLabel_fr, qrCodeLabel_de, qrCodeLink
  }
}`

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.79-2.46V9.79a5.78 5.78 0 1 0 4.88 5.71V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.28 4.28 0 0 1-3.23-1.48Z" />
    </svg>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const data = client ? await client.fetch(QUERY).catch(() => null) : null
  const page = data?.page
  const locale = await getLocale()
  const isAr = locale === "ar"
  const [t, tMeta] = await Promise.all([
    getTranslations("contact"),
    getTranslations("metadata"),
  ])
  return pageMetadata({
    locale,
    path: "/contact",
    title: (isAr && page?.heading_ar) || (locale === "en" && page?.heading) || t("title"),
    description: (isAr && page?.subheading_ar) || (locale === "en" && page?.subheading) || t("subtitle") || tMeta("description"),
  })
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const t = await getTranslations("contact")
  const locale = await getLocale()
  const isAr = locale === "ar"

  const [data, destinations] = await Promise.all([
    client ? client.fetch(QUERY).catch(() => null) : Promise.resolve(null),
    getDestinations(),
  ])
  const page = data?.page
  const s = data?.settings

  const pick = (en?: string, ar?: string) => (isAr ? ar || en : en)

  const cmsText = locale === "en" || isAr
  const heading = (cmsText ? pick(page?.heading, page?.heading_ar) : undefined) ?? t("title")
  const subheading = cmsText ? pick(page?.subheading, page?.subheading_ar) : t("subtitle")
  const address = pick(page?.address, page?.address_ar)
  const hours = pick(page?.workingHours, page?.workingHours_ar)
  const qrLabel = s ? localizedField(s, "qrCodeLabel", locale) : undefined

  const tCommon = await getTranslations("common")
  const hello = tCommon("whatsappHello")

  // "+201070731122" -> "+20 107 073 1122" for reading; links keep the raw number.
  const formatPhone = (raw: string) => {
    const digits = raw.replace(/[^\d+]/g, "")
    const m = digits.match(/^\+20(\d{3})(\d{3})(\d{4})$/)
    return m ? `+20 ${m[1]} ${m[2]} ${m[3]}` : raw
  }

  const cards = [
    s?.phone && { icon: Phone, label: t("phone"), value: formatPhone(s.phone), href: `tel:${s.phone}`, ltr: true },
    s?.whatsappNumber && {
      icon: MessageCircle,
      label: t("whatsapp"),
      value: t("chatNow"),
      href: whatsappUrl(s.whatsappNumber, hello),
      external: true,
    },
    s?.email && { icon: Mail, label: t("email"), value: s.email, href: `mailto:${s.email}`, ltr: true },
  ].filter(Boolean) as {
    icon: React.ElementType
    label: string
    value: string
    href: string
    external?: boolean
    ltr?: boolean
  }[]

  const socials = [
    s?.facebookUrl && { label: "Facebook", href: s.facebookUrl, Icon: Facebook },
    s?.instagramUrl && { label: "Instagram", href: s.instagramUrl, Icon: Instagram },
    s?.tiktokUrl && { label: "TikTok", href: s.tiktokUrl, Icon: TikTokIcon },
  ].filter(Boolean) as { label: string; href: string; Icon: React.ElementType }[]

  const hasQr = Boolean(page?.showQrCode && s?.qrCode?.asset)
  const hasMap = Boolean(page?.mapEmbedUrl)

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="solid" />

      <main className="relative isolate flex-1 overflow-hidden">
        <ScatteredCirclePatterns count={5} side="both" opacity={0.3} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-32 pb-20 md:px-8">
          {/* Intro + the two main actions */}
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl text-card-foreground sm:text-5xl">{heading}</h1>
            {subheading && (
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{subheading}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {s?.whatsappNumber && (
                <a
                  href={whatsappUrl(s.whatsappNumber, hello)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green-solid px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-green-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 md:text-base"
                >
                  <MessageCircle aria-hidden="true" className="size-5" />
                  {t("chatNow")}
                </a>
              )}
              <Link
                href="/plan-your-trip"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-solid px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 md:text-base"
              >
                {tCommon("planYourTrip")}
                <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Contact details beside a large map */}
          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            <div className="divide-y divide-border rounded-2xl border border-border bg-card/90 backdrop-blur-sm lg:col-span-2">
              {cards.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 p-5 transition-colors first:rounded-t-2xl hover:bg-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                    <c.icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">{c.label}</span>
                    <span className="block break-words text-base font-semibold text-foreground group-hover:text-brand-orange" dir={c.ltr ? "ltr" : undefined}>
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
              {address && (
                <div className="flex items-start gap-4 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">{t("address")}</span>
                    <span className="block whitespace-pre-line text-base font-semibold text-foreground">{address}</span>
                  </span>
                </div>
              )}
              {hours && (
                <div className="flex items-start gap-4 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                    <Clock aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted-foreground">{t("hours")}</span>
                    <span className="block text-base font-semibold text-foreground">{hours}</span>
                  </span>
                </div>
              )}
            </div>

            {hasMap && (
              <iframe
                src={page.mapEmbedUrl}
                title={t("address")}
                className="min-h-[360px] w-full rounded-2xl border border-border lg:col-span-3 lg:h-full"
                loading="lazy"
                allowFullScreen
              />
            )}
          </div>

          {/* Socials and QR code in one compact strip */}
          {(hasQr || socials.length > 0) && (
            <div className="mt-5 flex flex-col gap-6 rounded-2xl border border-border bg-card/90 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
              {socials.length > 0 && (
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("followUs")}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {socials.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="flex size-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand-orange hover:bg-brand-orange-solid hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {hasQr && (
                <div className="flex items-center gap-4">
                  {qrLabel && (
                    <span className="text-sm text-muted-foreground">{qrLabel}</span>
                  )}
                  <Image
                    src={urlFor(s.qrCode).url()}
                    alt={qrLabel || "QR code"}
                    width={112}
                    height={112}
                    className="rounded-lg border border-border bg-white p-1.5"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer destinations={destinations} siteSettings={s} locale={locale} />
    </div>
  )
}