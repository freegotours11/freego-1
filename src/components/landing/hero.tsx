"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Package,
  Compass,
  Car,
  Building2,
  Ship,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel"
import Link from "next/link"

const slides = [
  {
    img: "/hero1.jpg",
  },
  {
    img: "/hero2.jpg",
  },
  {
    img: "/hero3.jpg",
  },
  {
    img: "/hero4.jpg",
  },
  {
    img: "/hero5.jpg",
  },
  {
    img: "/hero6.jpg",
  },
  {
    img: "/hero7.jpg",
  },
  {
    img: "/hero8.jpg",
  },
]

const services = [
  {
    title: "Travel Packages",
    subtitle: "Carefully designed journeys across Egypt's most iconic regions.",
    icon: Package,
  },
  {
    title: "Day Tours & Excursions",
    subtitle: "Flexible cultural and nature-based experiences.",
    icon: Compass,
  },
  {
    title: "Transfers",
    subtitle:
      "Reliable ground and water transportation across all destinations.",
    icon: Car,
  },
  {
    title: "Hotels",
    subtitle: "Selected accommodations to match your journey style.",
    icon: Building2,
  },
  {
    title: "Nile Cruises",
    subtitle: "Timeless sailing experiences between Luxor and Aswan.",
    icon: Ship,
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [clickedService, setClickedService] = useState<number | null>(null)

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  const handleServiceClick = (index: number) => {
    setClickedService(index)
    setTimeout(() => setClickedService(null), 1000)
  }

  return (
    <div id="hero" className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0",
          )}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.img})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}

      {/* Static hero content overlay */}
      <div className="absolute inset-0 z-20 flex items-end justify-start md:pb-44 pb-24 px-4 pointer-events-none max-w-7xl mx-auto w-full">
        <div className="pointer-events-auto space-y-4 md:space-y-6 w-full">
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider drop-shadow-2xl max-w-4xl">
            Discover Egypt, Thoughtfully Curated
          </h1>
          <p className="text-white/95 text-base md:text-lg drop-shadow-lg max-w-2xl">
            From Cairo and Alexandria to Upper Egypt and the Red Sea, FreeGo
            Tours creates meaningful travel experiences shaped by local
            knowledge and delivered with care.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-6 w-full">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="ghost"
                className="p-6 rounded-none text-white font-semibold text-sm md:text-lg border border-gray-300 hover:bg-transparent hover:text-white"
                aria-label="Discover Egypt"
              >
                <a href="#where-to-go">Discover Egypt</a>
              </Button>
              <Button
                variant="ghost"
                className="p-6 rounded-none text-white font-semibold text-sm md:text-lg border border-gray-300 hover:bg-transparent hover:text-white"
                aria-label="Plan Your Trip"
              >
                <a
                  href="https://wa.me/201066109968"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Plan Your Trip
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="bg-[var(--brand-peach)]/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <button
                className="bg-[var(--brand-peach)]/30 backdrop-blur-sm rounded-2xl p-2 md:p-3 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Quick Access Services */}
      <div className="absolute bottom-0 left-0 right-0 z-15 px-2 sm:px-4 md:px-8 py-3 md:py-4 lg:py-6">
        <div className="max-w-7xl mx-auto relative">
          <Carousel
            opts={{
              align: "center",
              loop: true,
              dragFree: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {services.map((service, index) => {
                const Icon = service.icon
                const isClicked = clickedService === index
                const isActive = isClicked

                return (
                  <CarouselItem
                    key={index}
                    className="pl-2 md:pl-4 basis-[180px] sm:basis-[220px] md:basis-[280px] lg:basis-[300px]"
                  >
                    <div
                      className="flex items-center md:items-start gap-1.5 sm:gap-2 md:gap-3 cursor-pointer"
                      onClick={() => handleServiceClick(index)}
                    >
                      <div
                        className={cn(
                          "relative w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ease-in-out",
                          isActive
                            ? "bg-[var(--brand-green)]"
                            : "bg-transparent border-2 border-white",
                        )}
                        style={{
                          perspective: "1000px",
                        }}
                      >
                        <div
                          style={{
                            transform: isActive
                              ? "rotateY(360deg)"
                              : "rotateY(0deg)",
                            transformStyle: "preserve-3d",
                            transition:
                              "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                            display: "inline-block",
                          }}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <span className="block text-white text-xs sm:text-sm md:text-base font-medium">
                          {service.title}
                        </span>
                        <span className="hidden md:block text-white/85 text-xs mt-0.5 leading-snug">
                          {service.subtitle}
                        </span>
                      </div>
                    </div>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            <CarouselPrevious
              variant="ghost"
              size="icon"
              className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 h-8 w-8 md:h-9 md:w-9 rounded-full border-0 bg-white/20 hover:bg-white/30 text-white disabled:opacity-30"
              aria-label="Previous services"
            />
            <CarouselNext
              variant="ghost"
              size="icon"
              className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 h-8 w-8 md:h-9 md:w-9 rounded-full border-0 bg-white/20 hover:bg-white/30 text-white disabled:opacity-30"
              aria-label="Next services"
            />
          </Carousel>
        </div>
      </div>
    </div>
  )
}
