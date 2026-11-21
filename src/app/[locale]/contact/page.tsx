import { getLocale, getTranslations } from "next-intl/server"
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
  ArrowLeft,
  ArrowRight,
} from "lucide-react"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { localizedAlternates } from "@/lib/i18n/metadata"

export const revalidate = 60

const QUERY = `{
  "page": *[_id == "contactPage"][0]{
    heading, heading_ar, subheading, subheading_ar,
    address, address_ar, workingHours, workingHours_ar,
    mapEmbedUrl, showQrCode
  },
  "settings": *[_id == "siteSettings"][0]{
    email, phone, whatsappNumber,
    facebookUrl, instagramUrl, tiktokUrl,
    qrCode, qrCodeLabel, qrCodeLabel_ar, qrCodeLink
  }
}`

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.79-2.46V9.79a5.78 5.78 0 1 0 4.88 5.71V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.28 4.28 0 0 1-3.23-1.48Z" />
    </svg>
  )
}

export async function generateMetadata() {
  const data = client ? await client.fetch(QUERY).catch(() => null) : null
  const page = data?.page
  const locale = await getLocale()
  const isAr = locale === "ar"
  const t = await getTranslations("metadata")
  return {
    alternates: localizedAlternates(locale, "/contact"),
    title: (isAr && page?.heading_ar) || page?.heading || "Call Us",
    description: (isAr && page?.subheading_ar) || page?.subheading || undefined,
    openGraph: {
      siteName: "FreeGo Tours",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `/${locale}/contact`,
      title: t("title"),
      description: t("description"),
      images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "FreeGo Tours — Egypt Travel Experiences" }],
    },
  }
}

export default async function ContactPage() {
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

  const heading = pick(page?.heading, page?.heading_ar) ?? t("title")
  const subheading = pick(page?.subheading, page?.subheading_ar)
  const address = pick(page?.address, page?.address_ar)
  const hours = pick(page?.workingHours, page?.workingHours_ar)
  const qrLabel = pick(s?.qrCodeLabel, s?.qrCodeLabel_ar)

  const BackArrow = isAr ? ArrowRight : ArrowLeft

  const cards = [
    s?.phone && { icon: Phone, label: t("phone"), value: s.phone, href: `tel:${s.phone}` },
    s?.whatsappNumber && {
      icon: MessageCircle,
      label: t("whatsapp"),
      value: t("chatNow"),
      href: `https://wa.me/${s.whatsappNumber}`,
      external: true,
    },
    s?.email && { icon: Mail, label: t("email"), value: s.email, href: `mailto:${s.email}` },
  ].filter(Boolean) as {
    icon: React.ElementType
    label: string
    value: string
    href: string
    external?: boolean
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
      <Navbar variant="dark" className="bg-neutral-900/90" />

      <main className="relative isolate flex-1 overflow-hidden">
        <ScatteredCirclePatterns count={5} side="both" opacity={0.3} />

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-32 pb-20 sm:px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-peach/40 bg-white/80 px-5 py-2.5 text-sm font-medium text-gray-700 backdrop-blur-sm transition-all hover:border-brand-orange hover:text-brand-orange"
        >
          <BackArrow className="h-4 w-4" />
          {t("backToHome")}
        </Link>

        <Image
          src="/logo.webp"
          alt="FreeGo Tours"
          width={200}
          height={200}
          priority
          className="mb-8 h-20 w-auto"
        />

        <h1 className="text-4xl font-bold sm:text-5xl">{heading}</h1>

        {subheading && (
          <p className="mt-4 max-w-2xl text-lg text-gray-600">{subheading}</p>
        )}

        {/* الصف الأول */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-2xl border border-brand-peach/40 bg-white/80 p-6 backdrop-blur-sm transition-all hover:border-brand-orange hover:shadow-lg"
            >
              <c.icon className="h-6 w-6 text-brand-orange" />
              <div className="mt-4 text-sm text-gray-500">{c.label}</div>
              <div className="mt-1 text-lg font-medium break-words">{c.value}</div>
            </a>
          ))}
        </div>

        {/* الصف التاني: العنوان وساعات العمل والخريطة */}
        {(address || hours || hasMap) && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {address && (
              <div className="rounded-2xl border border-brand-peach/40 bg-white/80 p-6 backdrop-blur-sm">
                <MapPin className="h-6 w-6 text-brand-orange" />
                <div className="mt-4 text-sm text-gray-500">{t("address")}</div>
                <p className="mt-1 whitespace-pre-line text-lg font-medium">{address}</p>
              </div>
            )}

            {hours && (
              <div className="rounded-2xl border border-brand-peach/40 bg-white/80 p-6 backdrop-blur-sm">
                <Clock className="h-6 w-6 text-brand-orange" />
                <div className="mt-4 text-sm text-gray-500">{t("hours")}</div>
                <p className="mt-1 text-lg font-medium">{hours}</p>
              </div>
            )}

            {hasMap && (
              <iframe
                src={page.mapEmbedUrl}
                title="Map"
                className="h-full min-h-[240px] w-full rounded-2xl border border-brand-peach/40"
                loading="lazy"
                allowFullScreen
              />
            )}
          </div>
        )}

        {/* الصف التالت: السوشيال والـ QR */}
        {(hasQr || socials.length > 0) && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {socials.length > 0 && (
              <div className="flex flex-col justify-center rounded-2xl border border-brand-peach/40 bg-white/80 p-6 backdrop-blur-sm">
                <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase">
                  {t("followUs")}
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-brand-orange/30 text-gray-600 transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                    >
                      <Icon className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {hasQr && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-brand-peach/40 bg-white/80 p-6 backdrop-blur-sm">
                <div className="rounded-xl border-2 border-brand-orange/30 p-3">
                  <Image
                    src={urlFor(s.qrCode).url()}
                    alt={qrLabel || "QR code"}
                    width={140}
                    height={140}
                    className="rounded-md"
                  />
                </div>
                {qrLabel && (
                  <span className="text-center text-sm text-gray-600">{qrLabel}</span>
                )}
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