"use client"
import { useState } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { Cross2Icon, ImageIcon } from "@radix-ui/react-icons"

export default function PackageGallery({
  images,
  alt,
  videoUrl,
  videoPoster,
}: {
  images: string[]
  alt: string
  videoUrl?: string
  videoPoster?: string
}) {
  const t = useTranslations("packageDetail")
  const [lightbox, setLightbox] = useState<number | null>(null)

  if (images.length === 0 && !videoUrl) return null

  const main = images[0]
  const thumbs = images.slice(1, 5)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 rounded-xl overflow-hidden">
        {/* Main */}
        <div className="relative md:col-span-2 h-72 md:h-[26rem] group">
          {videoUrl ? (
            <video
              src={videoUrl}
              poster={videoPoster || main}
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : main ? (
            <button
              type="button"
              onClick={() => setLightbox(0)}
              className="absolute inset-0"
              aria-label={alt}
            >
              <Image src={main} alt={alt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" fetchPriority="high" loading="eager" />
            </button>
          ) : null}
        </div>

        {/* Thumbnails */}
        {thumbs.length > 0 && (
          <div className="hidden md:grid grid-rows-2 gap-2">
            {thumbs.slice(0, 2).map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightbox(i + 1)}
                className="relative h-full min-h-[8rem] group"
              >
                <Image src={src} alt={`${alt} ${i + 2}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                {i === 1 && images.length > 3 && (
                  <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-semibold">
                    +{images.length - 3}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <button
          type="button"
          onClick={() => setLightbox(0)}
          className="mt-3 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent transition-colors"
        >
          <ImageIcon className="w-4 h-4" /> {t("showAllPhotos")}
        </button>
      )}

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="absolute top-4 end-4 text-white/80 hover:text-white"
          >
            <Cross2Icon className="w-7 h-7" />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightbox]}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((i) => (i! - 1 + images.length) % images.length)
                }}
                className="absolute start-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-4xl"
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((i) => (i! + 1) % images.length)
                }}
                className="absolute end-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-4xl"
                aria-label="Next"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
