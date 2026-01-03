"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Plane, Car, Building2, Map, ArrowRight, Link, Link2, LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    text: ["BETWEEN SHADOW", "AND LIGHT"],
  },
  {
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80",
    text: ["SILENCE SPEAKS", "THROUGH FORM"],
  },
  {
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80",
    text: ["ESSENCE BEYOND", "PERCEPTION"],
  },
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    text: ["TRUTH IN", "EMPTINESS"],
  },
  {
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80",
    text: ["SURRENDER TO", "THE VOID"],
  },
];
const services = [
  {
    name: "Packages",
    icon: MapPin,
  },
  {
    name: "Day Trips & Excursions",
    icon: Plane,
  },
  {
    name: "Transfers",
    icon: Car,
  },
  {
    name: "Hotels",
    icon: Building2,
  },
  {
    name: "Nile Cruises",
    icon: Map,
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [clickedService, setClickedService] = useState<number | null>(null);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const handleServiceClick = (index: number) => {
    setClickedService(index);
    setTimeout(() => setClickedService(null), 1000);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.img})` }}
          >
            <div className="absolute inset-0 bg-black/30 flex items-end justify-start pb-16 md:pb-24 pl-8 md:pl-16">
              <div className="space-y-4 md:space-y-6">
                {slide.text.map((t, j) => (
                  <span
                    key={j}
                    className="block text-white text-4xl md:text-6xl lg:text-8xl font-bold tracking-wider uppercase drop-shadow-2xl"
                  >
                    {t}
                  </span>
                ))}
                <Button
                  variant="ghost"
                  className="mt-6 !py-6 !px-6 !rounded-xs text-white font-semibold text-sm md:text-lg border border-white"
                  aria-label="Discover more"
                >
                  Discover
                  <LinkIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <div className="absolute right-24 bottom-14 z-20 flex items-center gap-3">
        <button
          className="z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-blue)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          className="z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-blue)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      {/* Services Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-[15] px-2 sm:px-4 md:px-8 py-3 md:py-4 lg:py-6">
        <div className="flex items-center justify-center gap-4 md:gap-6 lg:gap-8 flex-wrap">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredService === index;
            const isClicked = clickedService === index;
            const isActive = isHovered || isClicked;

            return (
              <div
                key={index}
                className="flex items-center gap-1.5 sm:gap-2 md:gap-3 cursor-pointer group"
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                onClick={() => handleServiceClick(index)}
              >
                <div
                  className={cn(
                    "relative w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-500 ease-in-out",
                    isActive
                      ? "bg-[var(--brand-green)]"
                      : "bg-transparent border-2 border-white"
                  )}
                  style={{
                    perspective: "1000px",
                  }}
                >
                  <div
                    style={{
                      transform: isActive ? "rotateY(360deg)" : "rotateY(0deg)",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      display: "inline-block",
                    }}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>
                <span className="hidden md:block text-white text-xs sm:text-sm md:text-base font-medium whitespace-nowrap">
                  {service.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter */}
      {/* <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-20 bg-(--brand-green) backdrop-blur-sm md:px-6 md:py-3 px-4 py-2 rounded-2xl text-white text-sm font-mono tracking-wider">
        0{current + 1} / 0{slides.length}
      </div> */}
    </div>
  );
}
