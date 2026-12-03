/* eslint-disable @typescript-eslint/no-explicit-any */
import { Gallery4 } from "@/components/ui/gallery4"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import { getTranslations } from "next-intl/server"
import { localizedField } from "@/lib/i18n/localized-field"
import { clipText } from "@/lib/utils"

interface Package {
  _id: string
  title: string
  title_ar?: string
  excerpt?: string
  excerpt_ar?: string
  description?: any[]
  image: any
  slug: { current: string }
  duration?: string
  departure?: string
  category?: { title: string; title_ar?: string; slug: { current: string } }
  destination?: { title: string; title_ar?: string; slug: { current: string } }
}

interface DiscoverProps {
  packages?: Package[]
  locale?: string
}

// Fallback data if Sanity is not configured
const fallbackTourismData = [
  {
    _id: "fallback-1",
    title: "Philae Temple: The Jewel of Aswan",
    description:
      "Explore the stunning Philae Temple, dedicated to the goddess Isis, which was painstakingly relocated to Agilkia Island to save it from the rising waters of the Nile.",
    href: "#",
    image: "/insider1.png",
  },
  {
    _id: "fallback-2",
    title: "Valley of the Kings: Royal Tombs of Luxor",
    description:
      "Journey into the legendary Valley of the Kings, the final resting place of pharaohs including Tutankhamun.",
    href: "#",
    image: "/insider2.png",
  },
  {
    _id: "fallback-3",
    title: "Karnak Temple Complex: A Monumental Wonder",
    description:
      "Walk through the largest ancient religious site in the world. The Karnak Temple Complex in Luxor features massive columns, obelisks, and intricate hieroglyphics.",
    href: "#",
    image: "/insider3.png",
  },
  {
    _id: "fallback-4",
    title: "Abu Simbel: Ramesses II's Masterpiece",
    description:
      "Marvel at the colossal Abu Simbel temples, built by Ramesses II as a testament to his power.",
    href: "#",
    image: "/insider4.png",
  },
  {
    _id: "fallback-5",
    title: "Luxor Temple: The Ancient City's Heart",
    description:
      "Experience the breathtaking Luxor Temple, standing majestically on the east bank of the Nile.",
    href: "#",
    image: "/insider5.png",
  },
  {
    _id: "fallback-6",
    title: "Aswan High Dam: Modern Engineering Marvel",
    description:
      "Discover the Aswan High Dam, a modern engineering achievement that controls the Nile's flooding and generates hydroelectric power.",
    href: "#",
    image: "/insider6.png",
  },
]

export default async function Discover({ packages, locale = "en" }: DiscoverProps) {
  const t = await getTranslations("discover")

  const tourismData =
    packages && packages.length > 0
      ? packages.map((pkg) => ({
          _id: pkg._id,
          title: localizedField(pkg, "title", locale),
          description: clipText(localizedField(pkg, "excerpt", locale)),
          href: `/packages/${pkg.slug.current}`,
          image: pkg.image ? urlFor(pkg.image).url() : "/insider1.png",
          duration: localizedField(pkg, "duration", locale),
          category: pkg.category ? localizedField(pkg.category, "title", locale) : undefined,
          destination: pkg.destination ? localizedField(pkg.destination, "title", locale) : undefined,
        }))
      : fallbackTourismData

  return (
    <div id="discover" className="relative overflow-visible">
      <ScatteredCirclePatterns count={3} side="both" opacity={0.5} />
      <div className="relative z-20">
        <Gallery4
          title={t("heading")}
          description={t("description")}
          items={tourismData}
          ctaHref="/experiences"
          ctaLabel={t("viewAll")}
        />
      </div>
    </div>
  )
}
