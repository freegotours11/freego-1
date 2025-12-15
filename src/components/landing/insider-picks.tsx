"use client"

import { BentoGrid, BentoGridItem } from "../ui/bento-grid"
import Image from "next/image"
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react"

export default function InsiderPicks() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[var(--brand-cream)]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            ENJOY
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            INSIDER PICKS
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Discover the hidden gems and must-see attractions in Aswan and Luxor
          </p>
        </div>

        {/* Bento Grid */}
        <BentoGrid>
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={i === 3 || i === 6 ? "md:col-span-2" : ""}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}

const ImageHeader = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative flex flex-1 w-full h-full min-h-52 rounded-2xl overflow-hidden group-hover/bento:scale-102 transition-transform duration-300">
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  </div>
)

const items = [
  {
    title: "Valley of the Kings",
    description:
      "Discover the ancient tombs of pharaohs in Luxor's most famous necropolis.",
    header: <ImageHeader src="/insider1.png" alt="Valley of the Kings" />,
    icon: <IconClipboardCopy className="h-4 w-4 text-[var(--brand-orange)]" />,
  },
  {
    title: "Karnak Temple Complex",
    description:
      "Explore the magnificent temple complex dedicated to the god Amun in Luxor.",
    header: <ImageHeader src="/insider2.png" alt="Karnak Temple Complex" />,
    icon: <IconFileBroken className="h-4 w-4 text-[var(--brand-orange)]" />,
  },
  {
    title: "Philae Temple",
    description:
      "Visit the beautiful island temple dedicated to the goddess Isis in Aswan.",
    header: <ImageHeader src="/insider3.png" alt="Philae Temple" />,
    icon: <IconSignature className="h-4 w-4 text-[var(--brand-orange)]" />,
  },
  {
    title: "Abu Simbel Temples",
    description:
      "Marvel at Ramesses II's colossal rock-cut temples, one of Egypt's most impressive monuments near Aswan.",
    header: <ImageHeader src="/insider4.png" alt="Abu Simbel Temples" />,
    icon: <IconTableColumn className="h-4 w-4 text-[var(--brand-orange)]" />,
  },
  {
    title: "Luxor Temple",
    description:
      "Experience the grandeur of this ancient temple complex along the Nile in Luxor.",
    header: <ImageHeader src="/insider5.png" alt="Luxor Temple" />,
    icon: (
      <IconArrowWaveRightUp className="h-4 w-4 text-[var(--brand-orange)]" />
    ),
  },
  {
    title: "Nubian Villages",
    description:
      "Immerse yourself in the vibrant culture and colorful architecture of Aswan's Nubian communities.",
    header: <ImageHeader src="/insider6.png" alt="Nubian Villages" />,
    icon: (
      <IconBoxAlignTopLeft className="h-4 w-4 text-[var(--brand-orange)]" />
    ),
  },
  {
    title: "Temple of Hatshepsut",
    description:
      "Admire the unique mortuary temple of Egypt's female pharaoh, set against the cliffs of Deir el-Bahari in Luxor.",
    header: <ImageHeader src="/insider7.png" alt="Temple of Hatshepsut" />,
    icon: (
      <IconBoxAlignRightFilled className="h-4 w-4 text-[var(--brand-orange)]" />
    ),
  },
]
