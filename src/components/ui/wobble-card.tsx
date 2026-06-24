"use client"
import React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export const WobbleCard = ({
  children,
  containerClassName,
  className,
  showNoise = false,
  backgroundColor = "transparent",
  disableOnTouch = true, // Kept for backward compatibility
}: {
  children: React.ReactNode
  containerClassName?: string
  className?: string
  showNoise?: boolean
  backgroundColor?: string
  disableOnTouch?: boolean
}) => {
  return (
    <motion.section
      whileHover={disableOnTouch ? { y: -8 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        backgroundColor: backgroundColor,
      }}
      className={cn(
        "mx-auto w-full relative overflow-hidden",
        containerClassName
      )}
    >
      <div
        className="relative h-full overflow-hidden"
        style={{
          boxShadow:
            "0 10px 32px rgba(34, 42, 53, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.05), 0 4px 6px rgba(34, 42, 53, 0.08), 0 24px 108px rgba(47, 48, 55, 0.10)",
        }}
      >
        <div className={cn("h-full", className)}>
          {showNoise && <Noise />}
          {children}
        </div>
      </div>
    </motion.section>
  )
}

const Noise = () => {
  return (
    <div
      className="absolute inset-0 w-full h-full scale-[1.2] transform opacity-10 mask-[radial-gradient(#fff,transparent,75%)]"
      style={{
        backgroundImage: "url(/noise.webp)",
        backgroundSize: "30%",
      }}
    ></div>
  )
}
