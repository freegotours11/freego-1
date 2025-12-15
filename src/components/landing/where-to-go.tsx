"use client"

import { GlareCard } from "@/components/ui/glare-card"
import Image from "next/image"

const locations = [
  {
    title: "Aswan",
    image: "/aswan.png",
  },
  {
    title: "Deserts and Oases",
    image: "/deserts-and-oaises.png",
  },
  {
    title: "Mediterranean",
    image: "/med.png",
  },
  {
    title: "Red Sea",
    image: "/redsea.png",
  },
]

export default function WhereToGo() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[var(--brand-cream)]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            PICK
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            WHERE TO GO
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Pick your destination and start your Egypt experience now
          </p>
        </div>

        {/* Glare Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {locations.map((location, index) => (
            <GlareCard
              key={index}
              className="relative overflow-hidden group cursor-pointer"
            >
              {/* Background Image */}
              <Image
                src={location.image}
                alt={location.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/20 to-transparent" />

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {location.title}
                </h3>
              </div>
            </GlareCard>
          ))}
        </div>
      </div>
    </section>
  )
}
