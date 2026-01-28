/* eslint-disable @typescript-eslint/no-explicit-any */
import { Gallery4 } from "@/components/ui/gallery4"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"

interface DiscoverItem {
  _id: string
  title: string
  description: string
  image: any
  href?: string
}

interface DiscoverProps {
  discoverItems?: DiscoverItem[]
}

// Fallback data if Sanity is not configured
const fallbackTourismData = [
  {
    _id: "fallback-1",
    title: "Philae Temple: The Jewel of Aswan",
    description:
      "Explore the stunning Philae Temple, dedicated to the goddess Isis, which was painstakingly relocated to Agilkia Island to save it from the rising waters of the Nile. This architectural marvel showcases exquisite ancient Egyptian artistry and engineering.",
    href: "#",
    image: "/insider1.png",
  },
  {
    _id: "fallback-2",
    title: "Valley of the Kings: Royal Tombs of Luxor",
    description:
      "Journey into the legendary Valley of the Kings, the final resting place of pharaohs including Tutankhamun. Discover beautifully decorated tombs carved deep into the mountains, showcasing the grandeur of ancient Egyptian burial practices.",
    href: "#",
    image: "/insider2.png",
  },
  {
    _id: "fallback-3",
    title: "Karnak Temple Complex: A Monumental Wonder",
    description:
      "Walk through the largest ancient religious site in the world. The Karnak Temple Complex in Luxor features massive columns, obelisks, and intricate hieroglyphics that tell the story of over 30 pharaohs who contributed to its construction.",
    href: "#",
    image: "/insider3.png",
  },
  {
    _id: "fallback-4",
    title: "Abu Simbel: Ramesses II's Masterpiece",
    description:
      "Marvel at the colossal Abu Simbel temples, built by Ramesses II as a testament to his power. These magnificent structures were also relocated stone by stone to preserve them, representing one of the greatest archaeological rescue missions in history.",
    href: "#",
    image: "/insider4.png",
  },
  {
    _id: "fallback-5",
    title: "Luxor Temple: The Ancient City's Heart",
    description:
      "Experience the breathtaking Luxor Temple, standing majestically on the east bank of the Nile. This temple complex, connected to Karnak by the Avenue of Sphinxes, offers stunning evening illumination that brings ancient history to life.",
    href: "#",
    image: "/insider5.png",
  },
  {
    _id: "fallback-6",
    title: "Aswan High Dam: Modern Engineering Marvel",
    description:
      "Discover the Aswan High Dam, a modern engineering achievement that controls the Nile's flooding and generates hydroelectric power. Visit the dam and learn about its impact on Egyptian agriculture and the preservation of ancient monuments.",
    href: "#",
    image: "/insider6.png",
  },
]

export default function Discover({ discoverItems }: DiscoverProps) {
  // Use Sanity data if available, otherwise fallback to static data
  const tourismData =
    discoverItems && discoverItems.length > 0
      ? discoverItems.map((item) => ({
          _id: item._id,
          title: item.title,
          description: item.description,
          href: item.href || "#",
          image: item.image ? urlFor(item.image).url() : "/insider1.png",
        }))
      : fallbackTourismData
  return (
    <div className="relative overflow-visible">
      <ScatteredCirclePatterns count={3} side="both" opacity={0.5} />
      <div className="relative z-20">
        <Gallery4
          title="HIDDEN GEMS"
          description="Uncover the most captivating hidden treasures of Aswan and Luxor. From ancient temples to modern marvels, explore the timeless wonders that make these destinations truly extraordinary."
          items={tourismData}
        />
      </div>
    </div>
  )
}
