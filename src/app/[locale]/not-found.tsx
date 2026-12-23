import { getLocale, getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations, getSiteSettings } from "@/lib/sanity/fetch"
import { whatsappUrl } from "@/lib/contact"
import type { Metadata } from "next"
import { destinationHref } from "@/lib/superseded-listings"

// The locale layout sets robots "index, follow"; a 404 must not inherit it.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
}

/**
 * Localized 404. Unknown /en/* and /ar/* paths reach it through [locale]/[...rest].
 * It keeps the navbar, footer and links to the main sections so a visitor from an
 * old or mistyped link can carry on instead of leaving the site.
 */
export default async function NotFound() {
  const tHello = await getTranslations("common")
  const [t, locale, destinations, siteSettings] = await Promise.all([
    getTranslations("notFoundPage"),
    getLocale(),
    getDestinations(),
    getSiteSettings(),
  ])

  const links = [
    { href: "/", label: t("home"), primary: true },
    { href: "/plan-your-trip", label: t("planTrip") },
    { href: "/destinations/aswan", label: t("aswan") },
    { href: destinationHref("nile-cruises"), label: t("nileCruises") },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="solid" />
      <main className="flex flex-1 items-center justify-center bg-background px-4 pt-32 pb-20">
        <div className="max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-4xl">{t("heading")}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t("description")}</p>
          <nav className="mt-8 flex flex-wrap justify-center gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  link.primary
                    ? "rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                    : "rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                }
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl(siteSettings?.whatsappNumber, tHello("whatsappHello"))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
            >
              {t("whatsapp")}
            </a>
          </nav>
        </div>
      </main>
      <Footer destinations={destinations} siteSettings={siteSettings} locale={locale} />
    </div>
  )
}
