"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react"
import { cn } from "@/lib/utils"

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
]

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
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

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
                <button
                  className="mt-6 px-6 py-3 md:px-8 md:py-4 bg-[var(--brand-red)] text-white rounded-2xl font-semibold text-sm md:text-lg hover:scale-110 hover:bg-[var(--brand-orange)] transition-all cursor-pointer backdrop-blur-sm shadow-lg"
                  aria-label="Discover more"
                >
                  Discover
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-orange)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-orange)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Counter */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 bg-(--brand-red) backdrop-blur-sm md:px-6 md:py-3 px-4 py-2 rounded-2xl text-white text-sm font-mono tracking-wider">
        0{current + 1} / 0{slides.length}
      </div>

      {/* Social Media Icons */}
      <div className="absolute top-4 md:top-28 right-4 md:right-8 z-20 flex gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[var(--brand-red)] hover:border-[var(--brand-red)] transition-all duration-300 hover:scale-110"
            aria-label={social.label}
          >
            <social.icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  )
}
