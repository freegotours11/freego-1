/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { WobbleCard } from "@/components/ui/wobble-card"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"
import type { Package } from "@/lib/sanity/fetch"

interface InsiderPicksProps {
  packages?: Package[]
}

// Fallback data if Sanity is not configured
const fallbackItems = [
  {
    title: "Valley of the Kings",
    description:
      "Discover the ancient tombs of pharaohs in Luxor's most famous necropolis.",
    image: "/insider1.png",
    href: "",
  },
  {
    title: "Karnak Temple Complex",
    description:
      "Explore the magnificent temple complex dedicated to the god Amun in Luxor.",
    image: "/insider2.png",
    href: "",
  },
  {
    title: "Philae Temple",
    description:
      "Visit the beautiful island temple dedicated to the goddess Isis in Aswan.",
    image: "/insider3.png",
    href: "",
  },
  {
    title: "Abu Simbel Temples",
    description:
      "Marvel at Ramesses II's colossal rock-cut temples, one of Egypt's most impressive monuments near Aswan.",
    image: "/insider4.png",
    href: "",
  },
  {
    title: "Luxor Temple",
    description:
      "Experience the grandeur of this ancient temple complex along the Nile in Luxor.",
    image: "/insider5.png",
    href: "",
  },
  {
    title: "Nubian Villages",
    description:
      "Immerse yourself in the vibrant culture and colorful architecture of Aswan's Nubian communities.",
    image: "/insider6.png",
    href: "",
  },
  {
    title: "Temple of Hatshepsut",
    description:
      "Admire the unique mortuary temple of Egypt's female pharaoh, set against the cliffs of Deir el-Bahari in Luxor.",
    image: "/insider7.png",
    href: "",
  },
]

export default function InsiderPicks({ packages }: InsiderPicksProps) {
  const items =
    packages && packages.length > 0
      ? packages.map((pkg) => ({
          title: pkg.title,
          description: pkg.description || "",
          image: pkg.image ? urlFor(pkg.image).url() : "/insider1.png",
          href: `/packages/${pkg.slug.current}`,
        }))
      : fallbackItems
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (!carouselApi) {
      return
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
      setCurrentSlide(carouselApi.selectedScrollSnap())
    }
    updateSelection()
    carouselApi.on("select", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
    }
  }, [carouselApi])

  return (
    <section id="insider-picks" className="relative py-12 md:py-20 px-4 md:px-8 bg-[#dfe1d4] overflow-visible">
      <ScatteredCirclePatterns count={3} side="both" opacity={0.5} />
      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            ENJOY
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            INSIDER PICKS
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Our team&apos;s personal recommendations — must-see landmarks and
            meaningful experiences across Upper Egypt and beyond.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="block md:hidden">
          <Carousel
            setApi={setCarouselApi}
            opts={{
              dragFree: true,
            }}
          >
            <CarouselContent className="ml-0">
              {items.map((item, i) => (
                <CarouselItem key={i} className="pl-4">
                  <WobbleCard
                    containerClassName="h-72 rounded-lg"
                    className="h-full"
                  >
                    <InsiderCard item={item} />
                  </WobbleCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-4 flex justify-center gap-2">
            {items.map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  currentSlide === index ? "bg-primary" : "bg-primary/20"
                }`}
                onClick={() => carouselApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <div key={i} className={i === 3 || i === 6 ? "md:col-span-2" : ""}>
              <WobbleCard containerClassName="rounded-lg" className="h-full">
                <InsiderCard item={item} />
              </WobbleCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function InsiderCard({
  item,
}: {
  item: {
    title: string
    description: string
    image: string | any
    href?: string
  }
}) {
  const content = (
    <div className="relative group overflow-hidden cursor-pointer w-full">
      <div className="relative h-72 md:h-80 w-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-white/80 line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  )

  if (item.href) {
    return <Link href={item.href}>{content}</Link>
  }

  return content
}
