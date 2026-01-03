"use client"

import { useEffect } from "react"
import { motion, stagger, useAnimate } from "motion/react"
import Image from "next/image"
import Floating, { FloatingElement } from "@/components/ui/parallax-floating"
import { Button } from "@/components/ui/button"
import { LinkIcon } from "lucide-react"

const tourismImages = [
  {
    url: "/insider1.png",
    title: "Valley of the Kings",
  },
  {
    url: "/insider2.png",
    title: "Karnak Temple",
  },
  {
    url: "/insider3.png",
    title: "Philae Temple",
  },
  {
    url: "/insider4.png",
    title: "Abu Simbel",
  },
  {
    url: "/aswan.png",
    title: "Aswan",
  },
  {
    url: "/redsea.png",
    title: "Red Sea",
  },
  {
    url: "/insider5.png",
    title: "Luxor Temple",
  },
  {
    url: "/med.png",
    title: "Mediterranean",
  },
]

export default function CallToAction() {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      animate(
        ".floating-image",
        { opacity: [0, 1] },
        { duration: 0.5, delay: stagger(0.15) }
      )
    }, 100)

    return () => clearTimeout(timer)
  }, [animate])

  return (
    <section className="relative min-h-[550px] md:min-h-[600px] h-full flex items-center justify-center overflow-hidden bg-(--brand-green)">
      <div
        className="relative w-full mx-auto h-full min-h-[550px] md:min-h-[600px] flex justify-center items-center"
        ref={scope}
      >
        {/* Parallax Floating Images - Behind CTA */}
        <Floating sensitivity={-1} className="overflow-hidden z-10">
          {/* Image 1 - Top Left (visible on all screens, larger on mobile) */}
          <FloatingElement
            depth={0.5}
            className="top-[2%] left-[2%] md:top-[8%] md:left-[11%]"
          >
            <div className="floating-image relative w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 opacity-0">
              <Image
                src={tourismImages[0].url}
                alt={tourismImages[0].title}
                width={144}
                height={144}
                className="w-full h-full object-cover rounded-xl md:rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 2 - Top Center (visible on tablet+) */}
          <FloatingElement
            depth={1}
            className="hidden md:block top-[10%] left-[32%]"
          >
            <div className="floating-image relative w-28 h-28 md:w-40 md:h-40 opacity-0">
              <Image
                src={tourismImages[1].url}
                alt={tourismImages[1].title}
                width={160}
                height={160}
                className="w-full h-full object-cover rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 3 - Top Right (visible on all screens, larger on mobile) */}
          <FloatingElement
            depth={2}
            className="top-[1%] right-[2%] left-auto md:top-[2%] md:right-auto md:left-[53%]"
          >
            <div className="floating-image relative w-28 h-36 sm:w-32 sm:h-44 md:w-52 md:h-72 opacity-0">
              <Image
                src={tourismImages[2].url}
                alt={tourismImages[2].title}
                width={208}
                height={288}
                className="w-full h-full object-cover rounded-xl md:rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 4 - Far Right (visible on tablet+) */}
          <FloatingElement
            depth={1}
            className="hidden md:block top-[0%] left-[83%]"
          >
            <div className="floating-image relative w-32 h-32 md:w-44 md:h-44 opacity-0">
              <Image
                src={tourismImages[3].url}
                alt={tourismImages[3].title}
                width={176}
                height={176}
                className="w-full h-full object-cover rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 5 - Bottom Left (visible on all screens, larger on mobile) */}
          <FloatingElement
            depth={1}
            className="bottom-[8%] top-auto left-[2%] md:top-[40%] md:bottom-auto md:left-[2%]"
          >
            <div className="floating-image relative w-24 h-24 sm:w-28 sm:h-28 md:w-48 md:h-48 opacity-0">
              <Image
                src={tourismImages[4].url}
                alt={tourismImages[4].title}
                width={192}
                height={192}
                className="w-full h-full object-cover rounded-xl md:rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 6 - Bottom Right (visible on all screens, larger on mobile) */}
          <FloatingElement
            depth={2}
            className="bottom-[5%] top-auto right-[2%] left-auto md:top-[70%] md:bottom-auto md:right-auto md:left-[77%]"
          >
            <div className="floating-image relative w-24 h-32 sm:w-28 sm:h-40 md:w-48 md:h-64 opacity-0">
              <Image
                src={tourismImages[5].url}
                alt={tourismImages[5].title}
                width={192}
                height={256}
                className="w-full h-full object-cover rounded-xl md:rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 7 - Bottom Left Large (visible on tablet+) */}
          <FloatingElement
            depth={4}
            className="hidden md:block top-[73%] left-[15%]"
          >
            <div className="floating-image relative w-52 md:w-72 h-80 md:h-96 opacity-0">
              <Image
                src={tourismImages[6].url}
                alt={tourismImages[6].title}
                width={288}
                height={384}
                className="w-full h-full object-cover rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>

          {/* Image 8 - Bottom Center (visible on tablet+) */}
          <FloatingElement
            depth={1}
            className="hidden md:block top-[80%] left-[50%]"
          >
            <div className="floating-image relative w-32 h-32 md:w-44 md:h-44 opacity-0">
              <Image
                src={tourismImages[7].url}
                alt={tourismImages[7].title}
                width={176}
                height={176}
                className="w-full h-full object-cover rounded-2xl hover:scale-105 duration-200 cursor-pointer transition-transform shadow-lg"
              />
            </div>
          </FloatingElement>
        </Floating>

        {/* Main CTA Content - Above Images */}
        <motion.div
          className="relative z-50 text-center space-y-4 md:space-y-6 items-center flex flex-col px-8 md:px-8 max-w-[85%] sm:max-w-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.88, delay: 1.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-2 md:mb-4">
            Start Your Journey
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl">
            Discover the wonders of Egypt. From ancient temples to pristine
            beaches, your adventure awaits.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 md:mt-8"
          >
            <Button
              variant="ghost"
              asChild
              className="!py-6 !px-6 !rounded-xs text-white font-semibold text-sm md:text-lg border border-white"
            >
              <a
                href="https://wa.me/201066109968"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Your Trip
                <LinkIcon className="w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
