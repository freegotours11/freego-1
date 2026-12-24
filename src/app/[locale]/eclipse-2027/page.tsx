import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations, getSiteSettings, getPackages } from "@/lib/sanity/fetch"
import { PackageCard } from "@/components/packages/package-card"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"
import { enquiryRef, whatsappUrl } from "@/lib/contact"
import { forCards } from "@/lib/for-cards"
import { serializeJsonLd } from "@/lib/utils"

export const revalidate = 3600

const SLUGS = ["total-solar-eclipse-2027-luxor-tour", "solar-eclipse-2027-nile-cruise"]

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("eclipsePage")
  return pageMetadata({ locale, path: "/eclipse-2027", title: t("title"), description: t("intro") })
}

export default async function EclipsePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("eclipsePage")
  const [destinations, settings, packages] = await Promise.all([
    getDestinations().catch(() => []),
    getSiteSettings().catch(() => null),
    getPackages().catch(() => []),
  ])
  const trips = SLUGS.flatMap((slug) => packages.filter((p) => p.slug?.current === slug))
  const faqs = ([1, 2, 3] as const).map((n) => ({ q: t(`q${n}`), a: t(`a${n}`) }))
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="solid" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-28 pb-16">
        <h1 className="font-display text-3xl md:text-4xl mb-4">{t("title")}</h1>
        <p className="mb-6 max-w-2xl text-muted-foreground">{t("intro")}</p>
        <a
          href={whatsappUrl(settings?.whatsappNumber, t("whatsappMessage", { ref: enquiryRef(locale, "eclipse-2027") }))}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex min-h-12 items-center rounded-full bg-brand-green-solid px-6 font-semibold text-white"
        >
          {t("ask")}
        </a>
        <div className="grid gap-6 md:grid-cols-2">
          {forCards(trips).map((p, i) => (
            <PackageCard key={p._id} pkg={p} locale={locale} layout="grid" eager={i === 0} />
          ))}
        </div>
        <section className="mt-12 max-w-2xl space-y-6">
          {(["what", "where"] as const).map((k) => (
            <div key={k}>
              <h2 className="font-display text-2xl mb-2">{t(`${k}H`)}</h2>
              <p className="text-muted-foreground">{t(k)}</p>
            </div>
          ))}
          <div>
            <h2 className="font-display text-2xl mb-3">FAQ</h2>
            {faqs.map((f) => (
              <div key={f.q} className="mb-4">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      </main>
      <Footer destinations={destinations} siteSettings={settings} locale={locale} />
    </div>
  )
}
