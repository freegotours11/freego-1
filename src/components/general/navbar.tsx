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
import { Menu as MenuIcon, Thermometer, Sun, Cloud, Globe } from "lucide-react"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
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

// Temperature data for cities
const cityTemperatures = [
  { name: "Aswan", temp: 32, condition: "sunny" },
  { name: "Cairo", temp: 28, condition: "cloudy" },
  { name: "Luxor", temp: 35, condition: "sunny" },
]

// Get weather icon based on condition (inline display); yellow sun for sunny
const getWeatherIcon = (condition: string) => {
  const baseClass = "w-5 h-5 shrink-0 transition-colors"
  switch (condition) {
    case "sunny":
      return (
        <Sun className={cn(baseClass, "text-yellow-400")} fill="currentColor" />
      )
    case "cloudy":
      return <Cloud className={cn(baseClass, "text-white")} />
    default:
      return <Thermometer className={cn(baseClass, "text-white")} />
  }
}

// Inline weather display: C°value, الحرارة, icon (match reference image)
const TemperatureWidget = ({ scrolled }: { scrolled: boolean }) => {
  const current = cityTemperatures[0]
  const tempDisplay = Number(current.temp).toFixed(1)
  return (
    <div
      className="flex items-center gap-2 shrink-0 text-white"
      aria-label={`Weather: ${current.temp}°C, ${current.condition}, Temperature`}
    >
      <span className="text-lg font-semibold tabular-nums">
        C°{tempDisplay}
      </span>
      {getWeatherIcon(current.condition)}
    </div>
  )
}

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
] as const

type LanguageCode = (typeof LANGUAGES)[number]["value"]

// Language selector: popover trigger styled like the original badge, opens English / Arabic
function LanguageBadge() {
  const [lang, setLang] = useState<LanguageCode>("en")
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label="Select language"
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/40 text-white text-sm font-medium shrink-0 hover:bg-white/15 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white/50"
      >
        <span>{lang === "en" ? "EN" : "AR"}</span>
        <Globe className="w-4 h-4 shrink-0" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="z-[5010] w-40 p-1 rounded-xl border border-border bg-popover shadow-lg"
      >
        {LANGUAGES.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              setLang(option.value)
              setOpen(false)
            }}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-left",
              lang === option.value
                ? "bg-accent text-accent-foreground"
                : "text-popover-foreground hover:bg-accent/50",
            )}
          >
            {option.label}
          </button>
        ))}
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
  dark,
}: {
  setActive: (item: string) => void
  active: string | null
  item: string
  children?: React.ReactNode
  scrolled?: boolean
  dark?: boolean
}) {
  return (
    <div className="relative ">
      <motion.p
        transition={{ duration: 0.3 }}
        className={cn(
          "cursor-pointer transition-colors",
          dark ? "text-white" : scrolled ? "text-black" : "text-white",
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
        "relative rounded-full border border-transparent bg-brand-red/30 shadow-input flex justify-center space-x-4 px-8 py-6"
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

export default function FloatingNav({
  className,
  variant = "default",
}: {
  className?: string
  variant?: "default" | "dark"
}) {
  const { scrollY } = useScroll()
  const dark = variant === "dark"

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
        dark
          ? "md:bg-neutral-800/60 backdrop-blur-xl border-b border-white/5"
          : scrolled
            ? "md:bg-[#dfe1d468] backdrop-blur-xl border-b border-white/5"
            : "bg-transparent",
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
                dark={dark}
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
        {/* Weather + language/currency badge */}
        <div className="shrink-0 hidden lg:flex items-center gap-3 me-2">
          <TemperatureWidget scrolled={scrolled} />
          {/* <LanguageBadge /> */}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden flex items-center justify-between mx-2 sm:mx-4 px-2 sm:px-4 py-2 transition-colors",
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
                  dark
                    ? "text-white"
                    : scrolled
                      ? "text-black/70"
                      : "text-white/50",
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
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
