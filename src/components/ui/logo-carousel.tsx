// This template requires the Embla Auto Scroll plugin to be installed:
//
// npm install embla-carousel-auto-scroll

"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

interface Logos3Props {
  heading?: string;
  logos?: Logo[];
  className?: string;
}



const Logos3 = ({
  logos = [
    {
      id: "1",
      image: "/partners/jata.jpg",
      description: "JATA",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "2",
      image: "/partners/nta.jpg",
      description: "NTA",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "3",
      image: "/partners/ahk.png",
      description: "AHK",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "4",
      image: "/partners/amcham.png",
      description: "AMCHAM",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "5",
      image: "/partners/ustora.jpg",
      description: "Ustora",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "6",
      image: "/partners/italianchamber.png",
      description: "Italian Chamber",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "7",
      image: "/partners/iata.png",
      description: "IATA",
      className: "h-12 md:h-32 w-auto",
    },
    {
      id: "8",
      image: "/partners/drv.png",
      description: "DRV",
      className: "h-12 md:h-32 w-auto",
    },
    ],
}: Logos3Props) => {
  return (
    <section className="pt-10">
        <div className="relative mx-auto flex items-center justify-center lg:max-w-5xl">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true })]}
          >
            <CarouselContent className="ml-0">
              {logos.map((logo) => (
                <CarouselItem
                  key={logo.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5"
                >
                  <div className="mx-10 flex shrink-0 items-center justify-center">
                    <div>
                      <img
                        src={logo.image}
                        alt={logo.description}
                        className={logo.className}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-y-0 -left-4 w-12 bg-linear-to-r from-background to-transparent"></div>
          <div className="absolute inset-y-0 -right-4 w-12 bg-linear-to-l from-background to-transparent"></div>
        </div>
    </section>
  );
};

export { Logos3 };
