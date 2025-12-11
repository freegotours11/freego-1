"use client"
import React, { useState } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react"
import { cn } from "@/lib/utils"
import MenuItem, { Menu, ProductItem } from "@/components/general/header"
import { tourismNavItems } from "@/data"

export default function FloatingNav({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll()

  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    // Check if current is not undefined and is a number
    if (typeof current === "number") {
      const direction = current! - scrollYProgress.getPrevious()!

      if (scrollYProgress.get() < 0.05) {
        setVisible(false)
      } else {
        if (direction < 0) {
          setVisible(true)
        } else {
          setVisible(false)
        }
      }
    }
  })

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn("fixed top-10 inset-x-0 mx-auto z-5000", className)}
      >
        <Menu
          setActive={setActive}
          className="flex max-w-fit mx-auto border border-transparent dark:border-white/20 rounded-full dark:bg-black bg-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] pr-2 pl-8 py-2 items-center justify-center space-x-4"
        >
          <div className="flex items-center justify-center space-x-4">
            {tourismNavItems.map((navItem, idx) => (
              <MenuItem
                key={`nav-${idx}`}
                setActive={setActive}
                active={active}
                item={navItem.name}
              >
                <div className="grid grid-cols-2 gap-4 p-4">
                  {navItem.items.map((item, itemIdx) => (
                    <ProductItem
                      key={`item-${idx}-${itemIdx}`}
                      title={item.title}
                      description={item.description}
                      href={item.href}
                      src={item.src}
                      preventNavigation={true}
                    />
                  ))}
                </div>
              </MenuItem>
            ))}
          </div>
          <button className="border text-sm font-medium relative border-neutral-200 dark:border-white/20 text-black dark:text-white px-4 py-2 rounded-full ml-4">
            <span>Login</span>
            <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-linear-to-r from-transparent via-blue-500 to-transparent  h-px" />
          </button>
        </Menu>
      </motion.div>
    </AnimatePresence>
  )
}
