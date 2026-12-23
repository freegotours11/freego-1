import Navbar from "@/components/general/navbar"
import Footer from "@/components/landing/footer"
import { getDestinations, getSiteSettings } from "@/lib/sanity/fetch"
import PartnerForm from "@/components/general/partner-form"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/i18n/metadata"

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("partnerPage")
  return pageMetadata({ locale, path: "/tour-operators", title: t("title"), description: t("intro") })
}

export default async function TourOperatorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("partnerPage")
  const [destinations, settings] = await Promise.all([
    getDestinations().catch(() => []),
    getSiteSettings().catch(() => null),
  ])
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="solid" />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-28 pb-16">
        <h1 className="font-display text-3xl md:text-4xl mb-4">{t("title")}</h1>
        <p className="mb-4 text-muted-foreground">{t("intro")}</p>
        <ul className="mb-6 list-disc space-y-1 ps-5">
          {t("points").split("|").map((point) => <li key={point}>{point}</li>)}
        </ul>
        {settings?.partnerPdfUrl && (
          <p className="mb-6">
            <a href={settings.partnerPdfUrl} className="inline-flex min-h-11 items-center underline">{t("pdf")}</a>
          </p>
        )}
        <PartnerForm />
      </main>
      <Footer destinations={destinations} siteSettings={settings} locale={locale} />
    </div>
  )
}
