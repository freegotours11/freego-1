"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function FixedAd() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if ad was previously dismissed
    const adDismissed = localStorage.getItem("aswan-ad-dismissed")
    if (!adDismissed) {
      // Small delay to ensure smooth appearance
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    // Store dismissal in localStorage
    // localStorage.setItem("aswan-ad-dismissed", "true")
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed left-2 md:left-4 top-1/2 -translate-y-1/2 z-50 w-[280px] sm:w-[320px] md:w-[380px] bg-white rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white rounded-full p-1.5 transition-colors shadow-sm"
            aria-label="Close ad"
          >
            <X className="w-4 h-4 text-gray-700" />
          </button>

          {/* Image */}
          <div className="relative w-full h-[200px] md:h-[240px]">
            <Image
              src="/aswan.png"
              alt="Aswan: Where History Flows"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 320px, 380px"
            />
          </div>

          {/* Content */}
          <div className="p-4 md:p-5 space-y-3">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">
              Aswan: Where History Flows
            </h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Immerse yourself in the Jewel of the South. Witness majestic
              temples, soar above the Nile at dawn, and embrace the timeless
              magic of Egypt&apos;s most serene city.
            </p>
            <div className="pt-2">
              <Button
                variant="default"
                className="w-full bg-[var(--brand-green)] hover:bg-[var(--brand-green)]/90 text-white"
                onClick={() => {
                  // Navigate to Aswan section or page
                  const aswanSection = document.querySelector(
                    '[data-section="aswan"]'
                  )
                  if (aswanSection) {
                    aswanSection.scrollIntoView({ behavior: "smooth" })
                  }
                }}
              >
                Read More
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

