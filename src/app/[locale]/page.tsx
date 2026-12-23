import nextDynamic from "next/dynamic"
import Hero from "@/components/landing/hero"
import Navbar from "@/components/general/navbar"
import InsiderPicks from "@/components/landing/insider-picks"
import WhereToGo from "@/components/landing/where-to-go"
import TripRow from "@/components/landing/trip-row"
import FaqAccordion from "@/components/packages/faq-accordion"
import { Link } from "@/i18n/navigation"
import { localizedArray, localizedField } from "@/lib/i18n/localized-field"
import Footer from "@/components/landing/footer"
import { Partners } from "@/components/landing/partners"
import { AboutUs } from "@/components/landing/about-us"
import DeferredBg from "@/components/general/deferred-bg"

const FixedAd = nextDynamic(() => import("@/components/landing/fixed-ad"))
const CustomerReviews = nextDynamic(
  () => import("@/components/landing/customer-reviews").then((mod) => ({ default: mod.CustomerReviews })),
)
const Banner = nextDynamic(() => import("@/components/landing/banner"))
import {
  getDestinations,
  getTestimonials,
  getInsiderPickPackages,
  getPackages,
  getAboutUs,
  getPartners,
  getSiteSettings,
  getHeroSection,
  getCategories,
  type Destination,
  type Testimonial,
  type Package,
  type AboutUsData,
  type Partner,
  type SiteSettings,
  type HeroSectionData,
  type Category,
  type FaqItem,
} from "@/lib/sanity/fetch"
// Banner is dynamically imported above
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"
import { clipText } from "@/lib/utils"

export const revalidate = 3600

const MAX_INSIDER_PICKS = 5

// Cards clamp the excerpt to two lines, so only a short version is sent to the browser.
function forCards(packages: Package[]): Package[] {
  return packages.map((p) => ({
    ...p,
    // Cards show the excerpt only; the rich-text description in five languages stays on the server.
    description: undefined,
    description_ar: undefined,
    description_es: undefined,
    description_fr: undefined,
    description_de: undefined,
    excerpt: clipText(p.excerpt),
    excerpt_ar: clipText(p.excerpt_ar),
  }))
}

// The homepage components never read the SEO fields, and the English page never reads
// the Arabic description (localizedField only falls back from Arabic to English), so
// they are left out of the data sent to the browser.
function forHomepage(destinations: Destination[], locale: string): Destination[] {
  return destinations.map(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ({ seoTitle, seoTitle_ar, seoDescription, seoDescription_ar, _updatedAt, ...d }) =>
      locale === "ar" ? d : { ...d, description_ar: undefined },
  )
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [t, locale] = await Promise.all([
    getTranslations("metadata"),
    getLocale(),
  ])
  return {
    ...pageMetadata({
      locale,
      path: "/",
      title: t("title"),
      description: t("description"),
      imageAlt: "FreeGo Tours — Egypt Travel Experiences",
    }),
    title: { absolute: t("title") },
  }
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  const [
    allDestinations,
    testimonials,
    insiderPickPackages,
    allPackages,
    aboutUs,
    partners,
    siteSettings,
    heroData,
    categories,
    locale,
  ] = await Promise.all([
    getDestinations().catch((): Destination[] => []),
    getTestimonials().catch((): Testimonial[] => []),
    getInsiderPickPackages().catch((): Package[] => []),
    getPackages().catch((): Package[] => []),
    getAboutUs().catch((): AboutUsData | null => null),
    getPartners().catch((): Partner[] => []),
    getSiteSettings().catch((): SiteSettings | null => null),
    getHeroSection().catch((): HeroSectionData | null => null),
    getCategories().catch((): Category[] => []),
    getLocale(),
  ])

  const destinations = forHomepage(allDestinations, locale)

  // Best sellers first, then Studio order. Each trip appears in one row only.
  const ranked = [...allPackages].sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)))
  const cruises = ranked.filter((p) => p.category?.slug?.current === "nile-cruises").slice(0, 3)
  const shown = new Set(cruises.map((p) => p._id))
  const byCity = (city: string) =>
    ranked.filter((p) => p.destination?.slug?.current === city && !shown.has(p._id)).slice(0, 3)
  const cities = (["aswan", "luxor"] as const).map((city) => ({ city, packages: byCity(city) }))
  cities.forEach(({ packages }) => packages.forEach((p) => shown.add(p._id)))

  const insiderPicks = forCards(insiderPickPackages.filter((p) => !shown.has(p._id)).slice(0, MAX_INSIDER_PICKS))
  const addOns = allPackages.flatMap((p) =>
    (p.addOns ?? []).map((a) => ({ key: `${p._id}-${a._key}`, label: localizedField(a, "label", locale), slug: p.slug.current })),
  )
  const faqs = siteSettings ? localizedArray<SiteSettings, FaqItem>(siteSettings, "homeFaqs", locale) : []
  const [tNav, tHome, tDetail, tCommon] = await Promise.all([
    getTranslations("navbar"),
    getTranslations("home"),
    getTranslations("packageDetail"),
    getTranslations("common"),
  ])

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <FixedAd siteSettings={siteSettings} locale={locale} />
      <main>
      <Hero heroData={heroData} categories={categories} destinations={destinations} locale={locale} />
      <div className="bg-background relative">
        <DeferredBg src="/pattern-bg2.webp" />
        <div className="relative z-10">
          {cities.map(({ city, packages }) => (
            <TripRow
              key={city}
              title={tHome("topIn", { city: tNav(city) })}
              href={`/destinations/${city}`}
              linkLabel={tHome("seeAll")}
              packages={forCards(packages)}
              locale={locale}
            />
          ))}
          {addOns.length > 0 && (
            <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8">
              <h2 className="font-display text-2xl mb-3">{tDetail("addOns")}</h2>
              <ul className="flex flex-wrap gap-3">
                {addOns.map((a) => (
                  <li key={a.key}>
                    <Link href={`/packages/${a.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm">{a.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <TripRow title={tNav("nileCruises")} href="/categories/nile-cruises" linkLabel={tHome("seeAll")} packages={forCards(cruises)} locale={locale} />
        </div>
      </div>
      <div className="bg-brand-cream relative">
        <DeferredBg src="/pattern-bg.webp" />
        <div className="relative z-10">
          <InsiderPicks packages={insiderPicks} locale={locale} />
          <WhereToGo destinations={destinations} locale={locale} />
          <AboutUs data={aboutUs} locale={locale} />
          <Partners partners={partners} />
        </div>
      </div>

      <CustomerReviews testimonials={testimonials} locale={locale} />
      {faqs.length > 0 && (
        <section className="mx-auto w-full max-w-3xl px-4 py-12">
          <h2 className="font-display text-3xl mb-4">{tDetail("faqTitle")}</h2>
          <FaqAccordion items={faqs} />
        </section>
      )}
      <div className="px-4 py-10 text-center">
        <Link href="/plan-your-trip" className="inline-flex min-h-12 items-center rounded-full bg-brand-orange-solid px-8 font-semibold text-white">{tCommon("planYourTrip")}</Link>
      </div>
      <Banner siteSettings={siteSettings} locale={locale} />
      </main>
      <Footer
        destinations={destinations}
        siteSettings={siteSettings}
        locale={locale}
      />
    </div>
  )
}
