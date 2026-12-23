import Image from "next/image"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { getSiteSettings } from "@/lib/sanity/fetch"
import { enquiryRef, whatsappUrl } from "@/lib/contact"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("linksPage")
  // A page for social bios, not for search results.
  return { ...pageMetadata({ locale, path: "/links", title: t("title"), description: t("tagline") }), robots: { index: false, follow: true } }
}

const button =
  "flex min-h-14 w-full items-center justify-center rounded-full px-6 text-center font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
const card = `${button} border border-border bg-card`

export default async function LinksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("linksPage")
  const settings = await getSiteSettings().catch(() => null)
  const pages = [
    { href: "/plan-your-trip", label: t("plan") },
    { href: "/experiences", label: t("tours") },
    { href: "/extras", label: t("extras") },
    { href: "/eclipse-2027", label: t("eclipse") },
    { href: "/reviews", label: t("reviews") },
  ]
  const socials = [
    { href: settings?.instagramUrl || "https://www.instagram.com/free_go_tours/", label: "Instagram" },
    { href: settings?.facebookUrl || "https://www.facebook.com/free.go.tours/", label: "Facebook" },
    { href: settings?.tiktokUrl || "https://www.tiktok.com/@freegotours", label: "TikTok" },
    { href: "https://www.tripadvisor.com/Attraction_Review-g294204-d34734666-Reviews-Free_Go_Tours-Aswan_Aswan_Governorate_Nile_River_Valley.html", label: "Tripadvisor" },
  ]
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center gap-3 px-4 py-10">
      <Image src="/logo.webp" alt="FreeGo Tours" width={112} height={112} priority />
      <h1 className="font-display text-3xl">FreeGo Tours</h1>
      <p className="mb-3 text-center text-muted-foreground">{t("tagline")}</p>
      <a
        href={whatsappUrl(settings?.whatsappNumber, t("whatsappMessage", { ref: enquiryRef(locale, "links") }))}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} bg-brand-green-solid text-white`}
      >
        WhatsApp
      </a>
      {pages.map((p) => (
        <Link key={p.href} href={p.href} className={card}>
          {p.label}
        </Link>
      ))}
      <Link href="/" className={card}>
        {t("website")}
      </Link>
      <div className="mt-4 grid w-full grid-cols-2 gap-3">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={card}>
            {s.label}
          </a>
        ))}
      </div>
    </main>
  )
}
