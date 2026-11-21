"use client"

import { useEffect, useRef, useState } from "react"
import Script from "next/script"

export default function WeTravelReviewsWidget() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (typeof IntersectionObserver === "undefined") {
      const timeout = setTimeout(() => setShouldLoad(true), 0)
      return () => clearTimeout(timeout)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: "300px" },
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="flex min-h-[250px] w-full justify-start overflow-hidden [&_iframe]:!h-[69px] [&_iframe]:!max-w-full"
    >
      {shouldLoad && (
        <Script
          id="wetravel_review_widget"
          src="https://cdn.wetravel.com/widgets/embed_reviews.js"
          strategy="lazyOnload"
          data-env="https://www.wetravel.com"
          data-version="v0.3"
          data-userslug="free-go-tours"
          data-uid="2881194"
          data-showstars="true"
          data-showcount="true"
          data-name="WeTravel Review Widget"
          onError={() => {
            console.error("Failed to load the WeTravel review widget.")
          }}
        />
      )}
    </div>
  )
}
