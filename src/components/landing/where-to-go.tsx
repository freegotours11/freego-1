"use client"

import Image from "next/image"

const locations = [
  {
    title: "Private Travel",
    description:
      "Wherever you want to go, whatever you want to do – our experts will craft the adventure of your dreams.",
    image: "/insider1.png",
  },
  {
    title: "Small Group Journeys",
    description:
      "Our guided itineraries bring together likeminded travellers seeking shared experiences.",
    image: "/insider2.png",
  },
  {
    title: "Safari",
    description:
      "As the original pioneer of the luxury safari, our wildlife adventures remain the most exhilarating in Africa.",
    image: "/deserts-and-oaises.png",
  },
  {
    title: "Cruises",
    description:
      "From edge-of-the-map Expedition Cruises to enlightening voyages on the world's great rivers – always in five-star luxury.",
    image: "/insider3.png",
  },
  {
    title: "Private Jet",
    description:
      "This is the ultimate way to travel – hopping between wonders with an unrivaled sense of freedom.",
    image: "/insider4.png",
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

        {/* 3+2 Grid Layout */}
        <div className="flex flex-col gap-4">
          {/* Top Row - 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {locations.slice(0, 3).map((location, index) => (
              <LocationCard key={index} location={location} />
            ))}
          </div>

          {/* Bottom Row - 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {locations.slice(3, 5).map((location, index) => (
              <LocationCard key={index + 3} location={location} isLarge />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function LocationCard({
  location,
  isLarge = false,
}: {
  location: { title: string; description: string; image: string }
  isLarge?: boolean
}) {
  return (
    <div
      className={`relative group cursor-pointer overflow-hidden ${
        isLarge ? "h-80 md:h-96" : "h-72 md:h-80"
      }`}
    >
      {/* Background Image */}
      <Image
        src={location.image}
        alt={location.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        {/* Title at Top */}
        <h3 className="text-xl md:text-2xl lg:text-3xl font-serif text-white text-center">
          {location.title}
        </h3>

        {/* Description at Bottom */}
        <p className="text-sm md:text-base text-white/90 text-center leading-relaxed">
          {location.description}
        </p>
      </div>
    </div>
  )
}
