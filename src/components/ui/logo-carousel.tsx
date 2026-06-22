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
        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[
            AutoScroll({ playOnInit: true, stopOnInteraction: false }),
          ]}
        >
          <CarouselContent className="ms-0">
            {logos.map((logo) => (
              <CarouselItem
                key={logo.id}
                className="flex basis-1/2 justify-center ps-0 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
              >
                <div className="mx-6 md:mx-10 flex shrink-0 items-center justify-center">
                  <div>
                    <Image
                      width={160}
                      height={80}
                      src={logo.image}
                      alt={logo.description}
                      className={logo.className}
                      style={{ width: "auto", height: "auto", maxWidth: "100%", objectFit: "contain" }}
                    />
                  </div>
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
