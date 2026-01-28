"use client"
import React, { useState } from "react"
import {
  motion,
  useScroll,
  useMotionValueEvent,
  Transition,
} from "motion/react"
import { cn } from "@/lib/utils"
import { tourismNavItems } from "@/data"
import Image from "next/image"
import Link from "next/link"
import {
  Menu as MenuIcon,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Thermometer,
  Sun,
  Cloud,
} from "lucide-react"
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
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
}

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
]

// Temperature data for cities
const cityTemperatures = [
  { name: "Aswan", temp: 32, condition: "sunny" },
  { name: "Cairo", temp: 28, condition: "cloudy" },
  { name: "Luxor", temp: 35, condition: "sunny" },
]

// Get weather icon based on condition
const getWeatherIcon = (condition: string, scrolled: boolean) => {
  const iconClass = cn(
    "w-3.5 h-3.5 shrink-0 transition-colors",
    scrolled ? "text-amber-500" : "text-amber-300",
  )

  switch (condition) {
    case "sunny":
      return <Sun className={iconClass} fill="currentColor" />
    case "cloudy":
      return <Cloud className={iconClass} />
    default:
      return <Thermometer className={iconClass} />
  }
}

// Temperature Widget Component
const TemperatureWidget = ({ scrolled }: { scrolled: boolean }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            "flex items-center justify-center w-9 h-9 rounded-lg",
            scrolled
              ? "bg-gray-50/80 backdrop-blur-sm border border-gray-200/50 shadow-sm hover:bg-gray-100/80 text-gray-700 hover:text-gray-900"
              : "bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white/80 hover:text-white",
          )}
          aria-label="View weather"
        >
          <Thermometer className="w-5 h-5" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 bg-white/95 backdrop-blur-xl border border-gray-200/50 shadow-xl z-9999"
        align="end"
        sideOffset={8}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
            <Thermometer className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-lg text-gray-900">
              Weather Forecast
            </h3>
          </div>
          <div className="space-y-3">
            {cityTemperatures.map((city) => (
              <div
                key={city.name}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white shadow-sm">
                    {getWeatherIcon(city.condition, true)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">
                      {city.name}
                    </span>
                    <span className="text-xs text-gray-500 capitalize">
                      {city.condition}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-gray-900">
                    {city.temp}
                  </span>
                  <span className="text-sm text-gray-500">°C</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Last updated:{" "}
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function MenuItem({
  setActive,
  active,
  item,
  children,
  scrolled,
}: {
  setActive: (item: string) => void
  active: string | null
  item: string
  children?: React.ReactNode
  scrolled?: boolean
}) {
  return (
    <div className="relative ">
      <motion.p
        transition={{ duration: 0.3 }}
        className={cn(
          "cursor-pointer transition-colors",
          scrolled ? "text-black" : "text-white",
        )}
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
                className="bg-white backdrop-blur-sm rounded-2xl overflow-hidden border border-[var(--brand-peach)] shadow-xl"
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
      className={
        className ||
        "relative rounded-full border border-transparent bg-white shadow-input flex justify-center space-x-4 px-8 py-6"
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
        className="shrink-0 rounded-xl shadow-2xl transition-shadow"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black transition-colors">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-40">{description}</p>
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
      className="flex items-center gap-3 p-3 rounded-xl transition-colors"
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
  const { scrollY } = useScroll()

  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (typeof latest === "number") {
      setScrolled(latest > 0)
    }
  })

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 w-full transition-colors duration-300 md:py-5 py-2 overflow-x-hidden",
        scrolled ? "md:bg-white/60 backdrop-blur-xl" : "bg-transparent",
        mobileOpen ? "z-50" : "z-[5000]",
        className,
      )}
    >
      {/* Desktop Navigation */}
      <div className="hidden md:flex w-full max-w-7xl mx-auto items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0 mr-2 lg:mr-4">
          <Image
            src="/logo.png"
            alt="Freego"
            width={100}
            height={32}
            className="h-8 lg:h-12 w-auto"
          />
        </Link>
        <Menu
          setActive={setActive}
          className="flex py-2 flex-1 items-center justify-center min-w-0"
        >
          <div className="flex items-center justify-center space-x-2 lg:space-x-4 text-sm lg:text-lg flex-wrap gap-2">
            {tourismNavItems.map((navItem, idx) => (
              <MenuItem
                key={`nav-${idx}`}
                setActive={setActive}
                active={active}
                item={navItem.name}
                scrolled={scrolled}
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
        </Menu>
        {/* Temperature Widget */}
        <div className="shrink-0 hidden lg:block me-2">
          <TemperatureWidget scrolled={scrolled} />
        </div>
        {/* Social Media Icons */}
        <div className="flex gap-2 shrink-0">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className={cn(
                "w-8 h-8 flex items-center justify-center transition-colors duration-300",
                scrolled
                  ? "text-black/70 hover:text-black"
                  : "text-white/70 hover:text-white",
              )}
              aria-label={social.label}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden flex items-center justify-between mx-2 sm:mx-4 px-2 sm:px-4 py-2 backdrop-blur-xl rounded-lg shadow-lg max-w-full transition-colors",
          scrolled
            ? "bg-white/60 border border-black/10"
            : "bg-transparent border border-white/20",
        )}
      >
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
              className="p-2 rounded-xl transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon
                className={cn(
                  "w-6 h-6 transition-colors",
                  scrolled ? "text-black/70" : "text-white/50",
                )}
              />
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
                    className="h-8 w-auto"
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
                      <AccordionTrigger className="px-3 py-4 text-base font-medium text-white hover:no-underline">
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

              {/* Mobile Social Media Icons */}
              <div className="p-4 border-t border-white/10">
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white transition-colors duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
