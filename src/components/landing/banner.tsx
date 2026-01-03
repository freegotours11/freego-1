"use client"

import Image from "next/image"
import {
  BentoCell,
  BentoGrid,
  ContainerScroll,
} from "@/components/ui/hero-gallery-scroll-animation"

const IMAGES = [
  "/aswan.png",
  "/redsea.png",
  "/med.png",
  "/deserts-and-oaises.png",
  "/insider1.png",
]

export default function Banner() {
  return (
    <ContainerScroll className="h-[350vh]">
      <div className="sticky left-0 top-0 z-0 h-screen w-full px-4 md:px-8 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full">
          <BentoGrid className="h-full gap-2 overflow-hidden">
            {IMAGES.map((imageUrl, index) => (
              <BentoCell
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-xl shadow-[var(--brand-green)]/10"
              >
                <Image
                  className="size-full object-cover object-center"
                  src={imageUrl}
                  alt={`Travel destination ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </BentoCell>
            ))}
          </BentoGrid>
        </div>
      </div>
    </ContainerScroll>
  )
}
