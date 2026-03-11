"use client"

import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Truck,
} from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Image from "next/image"

export interface Gallery4Item {
  _id: string
  title: string
  description: string
  href: string
  image: string
}

export interface Gallery4Props {
  title?: string
  description?: string
  items: Gallery4Item[]
  headerClassName?: string
  headerTextClassName?: string
}

const Gallery4 = ({
  title = "Case Studies",
  description = "Discover how leading companies and developers are leveraging modern web technologies to build exceptional digital experiences. These case studies showcase real-world applications and success stories.",
  items,
  headerClassName = "",
  headerTextClassName = "",
}: Gallery4Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (!carouselApi) {
      return
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
      setCurrentSlide(carouselApi.selectedScrollSnap())
    }
    updateSelection()
    carouselApi.on("select", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
    }
  }, [carouselApi])

  return (
    <section className="lg:py-32 py-8 md:py-16">
      <div className={`${headerClassName} px-4 md:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
            <div className="flex flex-col gap-4">
              <span
                className={`text-sm font-medium uppercase tracking-wider ${
                  headerTextClassName
                    ? "text-white/70"
                    : "text-muted-foreground"
                }`}
              >
                Discover
              </span>
              <h2
                className={`text-3xl font-medium md:text-4xl lg:text-5xl ${headerTextClassName}`}
              >
                {title}
              </h2>
              <p
                className={`max-w-lg ${
                  headerTextClassName
                    ? "text-white/80"
                    : "text-muted-foreground"
                }`}
              >
                {description}
              </p>
            </div>
            <div className="shrink-0 gap-2 flex">
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  carouselApi?.scrollPrev()
                }}
                disabled={!canScrollPrev}
                className={`h-10 w-10 md:h-12 md:w-12 rounded-full disabled:opacity-30 ${
                  headerTextClassName
                    ? "bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
                    : "bg-white shadow-md border-border text-foreground hover:bg-accent"
                }`}
              >
                <ArrowLeft className="size-5 md:size-6" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  carouselApi?.scrollNext()
                }}
                disabled={!canScrollNext}
                className={`h-10 w-10 md:h-12 md:w-12 rounded-full disabled:opacity-30 ${
                  headerTextClassName
                    ? "bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
                    : "bg-white shadow-md border-border text-foreground hover:bg-accent"
                }`}
              >
                <ArrowRight className="size-5 md:size-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
            {items.map((item) => (
              <CarouselItem
                key={item._id}
                className="max-w-[320px] pl-[20px] lg:max-w-[360px]"
              >
                <a href={item.href} className="group">
                  <div className="group relative h-full min-h-108 max-w-full overflow-hidden md:aspect-5/4 lg:aspect-video">
                    <Image
                      width={0}
                      height={0}
                      sizes="100vw"
                      src={item.image}
                      alt={item.title}
                      className="absolute h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 h-full bg-linear-to-t from-black/90 via-black/40 to-transparent mix-blend-multiply" />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-4 text-white">
                      <div className="pt-4 text-xl font-semibold">
                        {item.title}
                      </div>
                      <div className="mb-6 line-clamp-2 text-brand-peach">
                        {item.description}
                      </div>
                      <div className="flex items-center text-sm">
                        Read more{" "}
                        <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <button
            onClick={() => carouselApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="hover:text-foreground transition-colors disabled:opacity-30"
            aria-label="Previous"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="tabular-nums font-medium">
            {currentSlide + 1} <span className="mx-1">—</span> {items.length}
          </span>
          <button
            onClick={() => carouselApi?.scrollNext()}
            disabled={!canScrollNext}
            className="hover:text-foreground transition-colors disabled:opacity-30"
            aria-label="Next"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

export { Gallery4 }
