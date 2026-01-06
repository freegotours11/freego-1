"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { Phone } from "lucide-react"

const insiderImages = [
  "/insider1.png",
  "/insider2.png",
  "/insider3.png",
  "/insider4.png",
  "/insider5.png",
  "/insider6.png",
  "/insider7.png",
  "/insider8.png",
]

const benefits = [
  "Let FreeGo take you on an extraordinary journey.",
  "We have been crafting unique travel experiences for more than a decade, serving diplomats, NGOs, and discerning travelers.",
  "Our unparalleled network of local experts can open every door and arrange the impossible across Egypt and beyond.",
  "Every FreeGo journey you book supports community and conservation initiatives, ensuring sustainable and responsible travel.",
  "Our dedicated support team provides 24/7 assistance so you can travel with confidence and peace of mind.",
]

export function AboutUs() {
  return (
    <section className="py-20 bg-brand-cream">
      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
        {/* Left Column - Text Content */}
        <div className="flex flex-col justify-between px-4 md:px-8 lg:px-12 xl:px-16 py-12 lg:py-16">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-8 md:mb-12 leading-tight">
              Why Choose FreeGo?
            </h2>
            <div className="space-y-6 md:space-y-8">
              {benefits.map((benefit, index) => (
                <p
                  key={index}
                  className="text-base md:text-lg text-muted-foreground leading-relaxed"
                >
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-8 md:mt-12">
            <Button
              size="lg"
              variant="outline"
              className="w-full md:w-auto border border-gray-800 rounded-none uppercase tracking-wider font-semibold bg-transparent px-8 py-6 text-sm md:text-base hover:bg-transparent hover:text-foreground transition-colors"
              asChild
            >
              <a href="tel:+201066109968" className="inline-flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                Talk to an Expert Today
              </a>
            </Button>
          </div>
        </div>

        {/* Right Column - Image Slider */}
        <div className="relative h-[500px] md:h-[600px] lg:h-full min-h-[500px]">
          <Carousel
            opts={{
              loop: true,
              align: "start",
            }}
            className="h-full w-full relative"
          >
            <CarouselContent className="h-full ml-0">
              {insiderImages.map((image, index) => (
                <CarouselItem key={index} className="h-full pl-0">
                  <div className="relative h-full w-full">
                    <Image
                      src={image}
                      alt={`FreeGo travel experience ${index + 1}`}
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-full object-cover"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4! -translate-y-1/2! h-12 w-12 rounded-full bg-white border-0 text-black hover:bg-white/90 shadow-lg z-10" />
            <CarouselNext className="right-4! -translate-y-1/2! h-12 w-12 rounded-full bg-white border-0 text-black hover:bg-white/90 shadow-lg z-10" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
