"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { LinkIcon } from "lucide-react"
import Image from "next/image"

export interface ExpandCardItem {
  _id: string
  title: string
  description: string
  image: string
  whatsappLink: string
}

export interface ExpandCardsProps {
  items: ExpandCardItem[]
}

const ExpandOnHover = ({ items }: ExpandCardsProps) => {
  const [expandedImage, setExpandedImage] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  // Desktop: expand on hover widths
  const getDesktopWidth = (index: number) =>
    index === expandedImage ? "40rem" : "8rem"

  // Mobile/Tablet: Vertical expand heights
  const getMobileHeight = (index: number) =>
    index === expandedImage ? "30rem" : "8rem"

  // Mobile/Tablet: Vertical stack with expand on click/hover
  if (isMobile || isTablet) {
    return (
      <div className="w-full px-4">
        <div className="flex flex-col gap-2 items-center justify-center">
          {items.map((item, idx) => (
            <div
              key={item._id}
              className="relative cursor-pointer overflow-hidden transition-all duration-500 ease-in-out rounded-2xl w-full"
              style={{
                height: getMobileHeight(idx),
              }}
              onClick={() => setExpandedImage(idx === expandedImage ? -1 : idx)}
              onMouseEnter={() => setExpandedImage(idx)}
            >
              <Image
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-full object-cover"
                src={item.image}
                alt={item.title}
              />
              {/* Overlay with content - only visible when expanded */}
              <div
                className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${
                  idx === expandedImage ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-white">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--brand-peach)] mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    className="!py-6 !px-6 !rounded-xs text-white font-semibold text-sm md:text-lg border border-white"
                  >
                    <a
                      href={item.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Book Now
                      <LinkIcon className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Desktop: Expand on hover
  return (
    <div className="relative grid min-h-[600px] grid-cols-1 items-center justify-center p-2 transition-all duration-300 ease-in-out lg:flex w-full">
      <div className="w-full h-full overflow-hidden rounded-2xl">
        <div className="flex h-full w-full items-center justify-center overflow-hidden">
          <div className="relative w-full max-w-7xl px-5">
            <div className="flex w-full items-center justify-center gap-1">
              {items.map((item, idx) => (
                <div
                  key={item._id}
                  className="relative cursor-pointer overflow-hidden transition-all duration-500 ease-in-out group"
                  style={{
                    width: getDesktopWidth(idx),
                    height: "40rem",
                  }}
                  onMouseEnter={() => setExpandedImage(idx)}
                >
                  <Image
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full h-full object-cover"
                    src={item.image}
                    alt={item.title}
                  />
                  {/* Overlay with content - only visible when expanded */}
                  <div
                    className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${
                      idx === expandedImage ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-[var(--brand-peach)] mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      <Button
                        asChild
                        variant="ghost"
                        className="!py-6 !px-6 !rounded-xs text-white font-semibold text-sm md:text-lg border border-white"
                      >
                        <a
                          href={item.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Book Now
                          <LinkIcon className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpandOnHover
