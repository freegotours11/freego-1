import { Amiri, Cormorant_Garamond, IBM_Plex_Sans_Arabic, Inter } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { notFound } from "next/navigation"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import GoogleAnalytics from "@/components/general/google-analytics"
import GoogleTagManager from "@/components/general/google-tag-manager"
import ConsentDefaults from "@/components/general/consent-defaults"
import CookieBanner from "@/components/general/cookie-banner"
import WebMcp from "@/components/general/web-mcp"
import SeasonScript from "@/components/seasonal/season-script"
import ChristmasEffects from "@/components/seasonal/christmas-effects"
import BackToTop from "@/components/general/back-to-top"
import ContactClickTracker from "@/components/general/contact-click-tracker"
import { Toaster } from "@/components/ui/sonner"
import { INDEXABLE_LOCALES, LOCALE_LABELS, routing, type Locale } from "@/i18n/routing"
import { FooterCategoriesProvider } from "@/components/landing/footer-categories"
import { getCategories, getPackageRefs, getSiteSettings } from "@/lib/sanity/fetch"
import { localizedField } from "@/lib/i18n/localized-field"
import { isEmptyListing } from "@/lib/listings"
import "../globals.css"

// Latin display face for headings. Replaces Argent CF, which was a Fontspring
// DEMO build and not licensed for production use.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

// Latin text face for body and UI. Replaces McQueen Display, which was a trial
// build and, being a display face, was never meant to carry body copy.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

// Arabic display face for headings. Replaces 29LT Zarid Serif, which is a
// commercial font. Amiri is a Naskh revival of the Bulaq Press type cut in
// Cairo in 1905, under the SIL Open Font License.
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
})

// Arabic text face for body copy. McQueen has no Arabic letters, so Arabic body
// text used to fall back to whatever system font the visitor had.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://freegotours.com"

// The browser UI (address bar, scrollbars) follows the device's light or dark setting too.
export const viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f7f6" },
    { media: "(prefers-color-scheme: dark)", color: "#102223" },
  ],
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("metadata")
  const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      // Arabic searchers type the brand in Arabic ("فري جو"), so Arabic titles carry the Arabic name.
      template: locale === "ar" ? "%s | فري جو تورز" : "%s | FreeGo Tours",
    },
    description: t("description"),
    openGraph: {
      siteName: locale === "ar" ? "فري جو تورز" : "FreeGo Tours",
      locale: LOCALE_LABELS[locale as Locale]?.og ?? "en_US",
      type: "website",
      url: `${SITE_URL}/${locale}`,
      title: t("title"),
      description: t("description"),
      images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "FreeGo Tours — Egypt Travel Experiences" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/social-share.jpg"],
    },
    // Locales without translated CMS content yet stay out of the index (see INDEXABLE_LOCALES).
    robots: INDEXABLE_LOCALES.includes(locale as Locale)
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        }
      : { index: false, follow: true },
    ...(gscVerification ? { verification: { google: gscVerification } } : {}),
  }
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "FreeGo Tours",
  alternateName: ["FreeGo", "Free Go Tours", "FreeGo Tours Aswan", "فري جو تورز", "فريجو تورز", "فري جو تورز أسوان"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  image: `${SITE_URL}/social-share.jpg`,
  knowsLanguage: ["en", "ar"],
  description:
    "FreeGo Tours is an Aswan-based travel agency offering private tours, Nile cruises and tailor-made trips across Egypt, including Aswan, Luxor, Cairo, Alexandria, the Red Sea and Marsa Alam.",
  // Cities named one by one so the brand is tied to each place people search with it.
  areaServed: [
    { "@type": "City", name: "Aswan" },
    { "@type": "City", name: "Luxor" },
    { "@type": "City", name: "Cairo" },
    { "@type": "City", name: "Hurghada" },
    { "@type": "Country", name: "Egypt" },
  ],
  email: "info@freegotours.com",
  telephone: "+201070731122",
  // Matches the verified Google Business Profile (address and opening hours).
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shiakha Oula, Awal Aswan",
    addressLocality: "Aswan",
    addressRegion: "Aswan Governorate",
    postalCode: "81111",
    addressCountry: "EG",
  },
  // Pin of the verified Google Business Profile listing.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.0836154,
    longitude: 32.8922344,
  },
  hasMap: "https://maps.google.com/?cid=18430750809923265257",
  // Office hours stay as on the Google Business Profile; online enquiries are answered 24/7 (contactPoint).
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  // Mirrors the social links in Sanity siteSettings; kept static so the root layout stays cacheable.
  sameAs: [
    "https://www.facebook.com/free.go.tours/",
    "https://www.instagram.com/free_go_tours/",
    "https://www.tiktok.com/@freegotours",
    // Verified Google Business Profile (same pin as hasMap).
    "https://maps.google.com/?cid=18430750809923265257",
    "https://www.tripadvisor.com/Attraction_Review-g294204-d34734666-Reviews-Free_Go_Tours-Aswan_Aswan_Governorate_Nile_River_Valley.html",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "info@freegotours.com",
    telephone: "+201070731122",
    availableLanguage: ["English", "Arabic"],
    // WhatsApp and email enquiries are answered around the clock.
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  },
}

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "FreeGo Tours",
  url: SITE_URL,
  inLanguage: ["en", "ar", "es", "fr", "de"],
  publisher: { "@id": `${SITE_URL}/#organization` },
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }
  setRequestLocale(locale)
  // Namespaces read only by server code (getTranslations) are not sent to the browser.
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const {
    metadata: _metadata,
    contact: _contact,
    booking: _booking,
    experiencesPage: _experiencesPage,
    ...messages
  } = await getMessages()
  /* eslint-enable @typescript-eslint/no-unused-vars */

  // Footer links to every category that has packages, on every page.
  const [categories, packages, settings] = await Promise.all([getCategories(), getPackageRefs(), getSiteSettings()])
  const socialLinks = settings?.socialLinks ?? []
  const legalLine = settings ? localizedField(settings, "licenceText", locale) : ""
  // Same email and phone as the footer and contact page: Sanity first, then the fallback.
  const email = settings?.email || orgJsonLd.email
  const telephone = settings?.phone || orgJsonLd.telephone
  const footerCategories = categories
    .filter((c) => c.slug?.current && !isEmptyListing(packages, "category", c.slug.current))
    .map((c) => ({ slug: c.slug.current, label: localizedField(c, "title", locale) }))

  // SeasonScript sets <html data-season> before paint; suppressHydrationWarning keeps React quiet about it.
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${cormorant.variable} ${inter.variable} ${amiri.variable} ${plexArabic.variable} antialiased`}>
        {/* Agent discovery (React hoists these into <head>). */}
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/json" />
        <link rel="api-catalog" href="/.well-known/api-catalog" />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([
              { ...orgJsonLd, email, telephone, contactPoint: { ...orgJsonLd.contactPoint, email, telephone }, sameAs: [...orgJsonLd.sameAs, ...socialLinks.flatMap((l) => (l.url ? [l.url] : []))] },
              websiteJsonLd,
            ]).replace(/</g, "\\u003c") }}
        />
        <SeasonScript />
        <ConsentDefaults />
        <GoogleTagManager />
        <NextIntlClientProvider messages={messages}>
          <FooterCategoriesProvider categories={footerCategories} socialLinks={socialLinks} legalLine={legalLine}>
            {children}
          </FooterCategoriesProvider>
          <Toaster position="top-center" richColors />
          <CookieBanner />
          <ChristmasEffects />
          <BackToTop />
          <ContactClickTracker />
        </NextIntlClientProvider>
        <GoogleAnalytics />
        <WebMcp />
      </body>
    </html>
  )
}
