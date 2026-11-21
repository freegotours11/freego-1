"use client"

import { useMemo } from "react"
import Image from "next/image"

const PATTERN_IMAGES = [
  "/pattern2.webp",
  // "/pattern3.png",
  // "/pattern4.png",
  // "/pattern5.png",
]

/**
 * Deterministic pseudo-random generator (mulberry32). Using a seeded PRNG
 * instead of Math.random() keeps the "scattered" layout identical on the
 * server and the client, which avoids the hydration mismatch (React #418)
 * that Math.random()-in-render was causing.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface ScatteredCirclePatternsProps {
  count?: number
  side?: "left" | "right" | "both"
  opacity?: number
  className?: string
}

export function ScatteredCirclePatterns({
  count = 3,
  side = "both",
  opacity = 1,
  className = "",
}: ScatteredCirclePatternsProps) {
  const positions = useMemo(() => {
    const positionsArray: Array<{
      top: number
      left?: number
      right?: number
      opacity: number
      size: "small" | "medium" | "large"
      image: string
    }> = []

    // Decorative layer sits behind text, so allow it to go genuinely faint.
    const minOpacity = Math.max(opacity, 0.15)

    const sideSeed = side === "left" ? 2 : side === "right" ? 3 : 1
    const rand = mulberry32(
      count * 1000 + sideSeed * 100 + Math.round(minOpacity * 10),
    )

    const verticalSpacing = 80 / count

    for (let i = 0; i < count; i++) {
      const baseTop = 10 + i * verticalSpacing
      const topVariation = Math.min(verticalSpacing * 0.3, 10)
      const top = baseTop + (rand() - 0.5) * topVariation

      const patternOpacity = Math.max(
        minOpacity * (0.8 + rand() * 0.2),
        0.15,
      )

      const sizeVariant = ["small", "medium", "large"][
        Math.floor(rand() * 3)
      ] as "small" | "medium" | "large"

      let currentSide: string
      if (side === "both") {
        currentSide = i % 2 === 0 ? "left" : "right"
      } else {
        currentSide = side
      }

      const horizontalVariation = 25 + rand() * 60

      const randomImage =
        PATTERN_IMAGES[Math.floor(rand() * PATTERN_IMAGES.length)]

      if (currentSide === "left") {
        positionsArray.push({
          top: Math.max(5, Math.min(95, top)),
          left: horizontalVariation,
          opacity: patternOpacity,
          size: sizeVariant,
          image: randomImage,
        })
      } else {
        positionsArray.push({
          top: Math.max(5, Math.min(95, top)),
          right: horizontalVariation,
          opacity: patternOpacity,
          size: sizeVariant,
          image: randomImage,
        })
      }
    }

    return positionsArray
  }, [count, side, opacity])

  const getSizeClass = (size: "small" | "medium" | "large") => {
    switch (size) {
      case "small":
        return "w-[30px] h-[30px] md:w-[50px] md:h-[50px]"
      case "medium":
        return "w-[40px] h-[40px] md:w-[70px] md:h-[70px]"
      case "large":
        return "w-[50px] h-[50px] md:w-[90px] md:h-[90px]"
    }
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-visible ${className}`}
      aria-hidden="true"
    >
      {positions.map((pos, index) => (
        <div
          key={index}
          className={`absolute ${getSizeClass(pos.size)} hidden select-none md:block`}
          style={{
            top: `${pos.top}%`,
            left: pos.left !== undefined ? `${pos.left}px` : undefined,
            right: pos.right !== undefined ? `${pos.right}px` : undefined,
            opacity: pos.opacity,
          }}
        >
          <Image
            src={pos.image}
            alt=""
            width={100}
            height={100}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  )
}