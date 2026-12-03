// This template requires the Embla Auto Scroll plugin to be installed:
//
// npm install embla-carousel-auto-scroll

"use client"

import AutoScroll from "embla-carousel-auto-scroll"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Image from "next/image"

interface Logo {
  id: string
  description: string
  image: string
  className?: string
}

interface Logos3Props {
  heading?: string
  logos?: Logo[]
  className?: string
}

const Logos3 = ({
  logos = [
    {
      id: "1",
      image: "/partners/jata.png",
      description: "JATA",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "2",
      image: "/partners/nta.png",
      description: "NTA",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "3",
      image: "/partners/ahk.png",
      description: "AHK",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "4",
      image: "/partners/amcham.png",
      description: "AMCHAM",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "5",
      image: "/partners/ustora.png",
      description: "Ustora",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "6",
      image: "/partners/italianchamber.png",
      description: "Italian Chamber",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "7",
      image: "/partners/iata.png",
      description: "IATA",
      className: "h-12 md:h-20 w-auto",
    },
    {
      id: "8",
      image: "/partners/drv.png",
      description: "DRV",
      className: "h-12 md:h-20 w-auto",
    },
  ],
}: Logos3Props) => {
  return (
    <section className="pt-10">
      <div className="relative mx-auto flex items-center justify-center w-full min-h-[48px] md:min-h-[80px]">
        {/* w-full keeps the carousel narrower than its logos, which Embla needs
            to loop and auto-scroll; without it the strip sizes to its content and stops. */}
        <Carousel
          className="w-full"
          opts={{ loop: true, align: "start", dragFree: true }}
          plugins={[
            AutoScroll({ playOnInit: true, stopOnInteraction: false }),
          ]}
        >
          <CarouselContent className="ms-0">
            {/* Repeat short lists so the loop always has more logos than fit on screen. */}
            {(logos.length < 12 ? [...logos, ...logos] : logos).map((logo, index) => (
              <CarouselItem
                key={`${logo.id}-${index}`}
                className="flex basis-auto justify-center ps-0"
              >
                {/* Every logo gets the same white tile, so logos with and without
                    their own white box look alike. */}
                <div className="mx-2 flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white p-3 shadow-sm md:mx-3 md:w-44">
                  <Image
                    width={160}
                    height={80}
                    src={logo.image}
                    alt={logo.description}
                    className="max-h-16 w-auto max-w-full object-contain"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}

export { Logos3 }
