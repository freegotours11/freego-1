"use client"
import React, { useState } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  Transition,
} from "motion/react"
import { cn } from "@/lib/utils"
import { tourismNavItems } from "@/data"
import Image from "next/image"
import Link from "next/link"

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
}

function MenuItem({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void
  active: string | null
  item: string
  children?: React.ReactNode
}) {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative ">
      <motion.p
        transition={{ duration: 0.3 }}
        className="cursor-pointer text-black hover:opacity-[0.9] dark:text-white"
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition as Transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 transform -translate-x-1/2 pt-4">
              <motion.div
                transition={transition as Transition}
                layoutId="active" // layoutId ensures smooth animation
                className="bg-white dark:bg-black backdrop-blur-sm rounded-2xl overflow-hidden border border-black/[0.2] dark:border-white/[0.2] shadow-xl"
              >
                <motion.div
                  layout // layout ensures smooth animation
                  className="w-max h-full p-4"
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}

function Menu({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className={
        className ||
        "relative rounded-full border border-transparent dark:bg-black dark:border-white/[0.2] bg-white shadow-input flex justify-center space-x-4 px-8 py-6"
      }
    >
      {children}
    </nav>
  )
}

const ProductItem = ({
  title,
  description,
  href,
  src,
  preventNavigation = false,
}: {
  title: string
  description: string
  href: string
  src: string
  preventNavigation?: boolean
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (preventNavigation) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const content = (
    <div className="flex space-x-2 cursor-pointer">
      <Image
        src={src}
        width={140}
        height={70}
        alt={title}
        className="shrink-0 rounded-md shadow-2xl"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-40 dark:text-neutral-300">
          {description}
        </p>
      </div>
    </div>
  )

  if (preventNavigation) {
    return (
      <div onClick={handleClick} className="block">
        {content}
      </div>
    )
  }

  return <Link href={href}>{content}</Link>
}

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
