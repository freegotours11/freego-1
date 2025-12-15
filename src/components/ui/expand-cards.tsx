"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import Image from "next/image"

export interface ExpandCardItem {
  id: string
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

  const getImageWidth = (index: number) =>
    index === expandedImage ? "40rem" : "8rem"

  return (
    <div className="relative grid min-h-[600px] grid-cols-1 items-center justify-center p-2 transition-all duration-300 ease-in-out lg:flex w-full">
      <div className="w-full h-full overflow-hidden rounded-2xl">
        <div className="flex h-full w-full items-center justify-center overflow-hidden">
          <div className="relative w-full max-w-7xl px-5">
            <div className="flex w-full items-center justify-center gap-1">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 ease-in-out group"
                  style={{
                    width: getImageWidth(idx),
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
                        size="sm"
                        className="bg-[var(--brand-red)] text-white hover:bg-[var(--brand-orange)] rounded-xl"
                      >
                        <a
                          href={item.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MessageCircle className="w-4 h-4" />
                          Book Now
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
