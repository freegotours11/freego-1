"use client"

import { useEffect, useRef } from "react"

interface DeferredBgProps {
  src: string
  size?: string
  opacity?: number
}

export default function DeferredBg({ src, size = "200px", opacity = 0.03 }: DeferredBgProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.background = `url('${src}')`
    el.style.backgroundSize = size
    el.style.backgroundRepeat = "repeat"
    el.style.opacity = String(opacity)
  }, [src, size, opacity])

  return (
    <div
      ref={ref}
      className="absolute inset-0 pointer-events-none transition-opacity duration-500"
      aria-hidden="true"
      style={{ opacity: 0, zIndex: 0 }}
    />
  )
}
