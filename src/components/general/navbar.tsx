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
import { Menu as MenuIcon } from "lucide-react"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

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
        className="cursor-pointer text-black hover:text-[var(--brand-red)] dark:text-white transition-colors"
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
                className="bg-white dark:bg-black backdrop-blur-sm rounded-2xl overflow-hidden border border-[var(--brand-peach)] dark:border-white/[0.2] shadow-xl"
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
    <div className="flex space-x-2 cursor-pointer group">
      <Image
        src={src}
        width={140}
        height={70}
        alt={title}
        className="shrink-0 rounded-xl shadow-2xl group-hover:shadow-[var(--brand-red)]/20 transition-shadow"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white group-hover:text-[var(--brand-red)] transition-colors">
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

// Mobile menu item component
const MobileProductItem = ({
  title,
  description,
  href,
  src,
  onClose,
}: {
  title: string
  description: string
  href: string
  src: string
  onClose: () => void
}) => {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors"
    >
      <Image
        src={src}
        width={60}
        height={40}
        alt={title}
        className="shrink-0 rounded-lg object-cover w-[60px] h-[40px]"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-white truncate">{title}</h4>
        <p className="text-xs text-white/60 line-clamp-1">{description}</p>
      </div>
    </Link>
  )
}

export default function FloatingNav({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll()

  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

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
        className={cn(
          "fixed top-10 inset-x-0 mx-auto",
          mobileOpen ? "z-50" : "z-[5000]",
          className
        )}
      >
        {/* Desktop Navigation */}
        <Menu
          setActive={setActive}
          className="hidden lg:flex max-w-fit mx-auto border border-(--brand-peach)/50 dark:border-white/20 rounded-2xl dark:bg-black bg-white shadow-[0px_2px_3px_-1px_rgba(240,9,8,0.1),0px_1px_0px_0px_rgba(216,55,5,0.02),0px_0px_0px_1px_rgba(255,225,216,0.3)] pr-2 pl-4 py-2 items-center justify-center space-x-4"
        >
          {/* Logo */}
          <Link href="/" className="shrink-0 mr-4">
            <Image
              src="/logo.png"
              alt="Freego"
              width={100}
              height={32}
              className="h-10 w-auto"
            />
          </Link>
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
          <button className="border text-sm font-medium relative border-[var(--brand-peach)] dark:border-white/20 text-black dark:text-white px-4 py-2 rounded-xl ml-4 hover:bg-[var(--brand-red)] hover:text-white hover:border-[var(--brand-red)] transition-all">
            <span>Login</span>
            <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-[var(--brand-red)] to-transparent h-px" />
          </button>
        </Menu>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center justify-between mx-4 px-4 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Freego"
              width={80}
              height={26}
              className="h-8 w-auto"
            />
          </Link>

          {/* Mobile Menu Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="p-2 rounded-xl hover:bg-[var(--brand-peach)]/20 transition-colors"
                aria-label="Open menu"
              >
                <MenuIcon className="w-6 h-6 text-black dark:text-white" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] sm:w-[350px] bg-black/80 backdrop-blur-xl border-l border-white/20 p-0"
            >
              <SheetHeader className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <Link href="/" onClick={() => setMobileOpen(false)}>
                    <Image
                      src="/logo.png"
                      alt="Freego"
                      width={80}
                      height={26}
                      className="h-8 w-auto brightness-0 invert"
                    />
                  </Link>
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                </div>
              </SheetHeader>

              {/* Mobile Menu Content */}
              <div className="flex flex-col h-[calc(100%-80px)]">
                <div className="flex-1 overflow-y-auto py-4 px-2">
                  <Accordion type="single" collapsible className="w-full">
                    {tourismNavItems.map((navItem, idx) => (
                      <AccordionItem
                        key={`mobile-nav-${idx}`}
                        value={navItem.name}
                        className="border-b border-white/10"
                      >
                        <AccordionTrigger className="px-3 py-4 text-base font-medium text-white hover:text-[var(--brand-peach)] hover:no-underline">
                          {navItem.name}
                        </AccordionTrigger>
                        <AccordionContent className="pb-2">
                          <div className="flex flex-col gap-1">
                            {navItem.items.map((item, itemIdx) => (
                              <MobileProductItem
                                key={`mobile-item-${idx}-${itemIdx}`}
                                title={item.title}
                                description={item.description}
                                href={item.href}
                                src={item.src}
                                onClose={() => setMobileOpen(false)}
                              />
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                {/* Mobile Login Button */}
                <div className="p-4 border-t border-white/10">
                  <button className="w-full border text-sm font-medium border-white/30 text-white px-4 py-3 rounded-xl hover:bg-[var(--brand-red)] hover:border-[var(--brand-red)] transition-all">
                    Login
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
