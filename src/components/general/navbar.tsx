"use client"
import React, { useState } from "react"
import { useScroll, useMotionValueEvent } from "motion/react"
import { cn } from "@/lib/utils"
import { landingNavItems } from "@/data"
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
const TemperatureWidget = () => {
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

function Menu({
  children,
  className,
}: {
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
        <Menu className="flex py-2 flex-1 items-center justify-center min-w-0">
          <div className="flex items-center justify-center space-x-2 lg:space-x-4 text-sm lg:text-lg flex-wrap gap-2">
            {landingNavItems.map((navItem) => (
              <Link
                key={navItem.href}
                href={navItem.href}
                className={cn(
                  "cursor-pointer transition-colors hover:opacity-90",
                  dark ? "text-white" : scrolled ? "text-black" : "text-white",
                )}
              >
                {navItem.name}
              </Link>
            ))}
          </div>
        </Menu>
        {/* Weather + language/currency badge */}
        <div className="shrink-0 hidden lg:flex items-center gap-3 me-2">
          <TemperatureWidget />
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
                <nav className="flex flex-col gap-1">
                  {landingNavItems.map((navItem) => (
                    <Link
                      key={navItem.href}
                      href={navItem.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-4 text-base font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      {navItem.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
