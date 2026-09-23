import { getLocale, getTranslations } from "next-intl/server"
import { client } from "@/sanity/lib/client"
import { urlFor } from "@/sanity/lib/image"
import Image from "next/image"
import Link from "next/link"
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
    qrCode, qrCodeLabel, qrCodeLabel_ar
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
  const { page } = await client.fetch(QUERY)
  const locale = await getLocale()
  const isAr = locale === "ar"
  return {
    title: (isAr && page?.heading_ar) || page?.heading || "Call Us",
    description: (isAr && page?.subheading_ar) || page?.subheading || undefined,
  }
}

export default async function ContactPage() {
  const t = await getTranslations("contact")
  const locale = await getLocale()
  const isAr = locale === "ar"
  const { page, settings: s } = await client.fetch(QUERY)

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

  return (
    <main className="relative isolate overflow-hidden">
      <ScatteredCirclePatterns count={5} side="both" opacity={0.3} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-32 pb-20 sm:px-6">
        {/* زرار الرجوع للرئيسية */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-peach/40 bg-white/80 px-5 py-2.5 text-sm font-medium text-gray-700 backdrop-blur-sm transition-all hover:border-brand-orange hover:text-brand-orange"
        >
          <BackArrow className="h-4 w-4" />
          {t("backToHome")}
        </Link>

        <Image
          src="/logo.png"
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

        {(address || hours) && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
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
          </div>
        )}

        {page?.showQrCode && s?.qrCode?.asset && (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-brand-peach/40 bg-white/80 p-8 backdrop-blur-sm">
            <Image
              src={urlFor(s.qrCode).width(320).height(320).url()}
              alt={qrLabel || "QR code"}
              width={160}
              height={160}
              className="rounded-lg"
            />
            {qrLabel && <span className="text-sm text-gray-600">{qrLabel}</span>}
          </div>
        )}

        {socials.length > 0 && (
          <div className="mt-14">
            <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase">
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
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-peach/40 bg-white/80 text-gray-600 backdrop-blur-sm transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        )}

        {page?.mapEmbedUrl && (
          <iframe
            src={page.mapEmbedUrl}
            title="Map"
            className="mt-12 h-96 w-full rounded-2xl border border-brand-peach/40"
            loading="lazy"
            allowFullScreen
          />
        )}
      </div>
    </main>
  )
}