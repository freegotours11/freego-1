"use client"

import { useEffect, useState } from "react"

interface DeferredBgProps {
  src: string
  size?: string
  opacity?: number
}

export default function DeferredBg({ src, size = "200px", opacity = 0.03 }: DeferredBgProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
      style={{
        background: `url('${src}')`,
        backgroundSize: size,
        backgroundRepeat: "repeat",
        opacity,
        zIndex: 0,
      }}
    />
  )
}
