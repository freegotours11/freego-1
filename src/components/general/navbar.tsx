"use client"
import React, { useState, useEffect } from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { landingNavItems } from "@/data"
import Image from "next/image"
import Link from "next/link"
import {
  Menu as MenuIcon,
  Thermometer,
  Sun,
  Cloud,
  CloudRain,
} from "lucide-react"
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
import { Button } from "@/components/ui/button"
import LanguageToggle from "@/components/general/language-toggle"
import { useTranslations, useLocale } from "next-intl"
import { usePathname } from "next/navigation"

/** Set to true when the Plan Your Trip CTA should be shown again. */
const SHOW_PLAN_TRIP_BUTTON = true

interface CityWeather {
  name: string
  temp: number
  condition: "sunny" | "cloudy" | "rainy" | "unknown"
}

const CITY_COORDS = [
  { name: "Aswan", lat: 24.09, lon: 32.9 },
  { name: "Cairo", lat: 30.04, lon: 31.24 },
  { name: "Luxor", lat: 25.69, lon: 32.64 },
]

function weatherCodeToCondition(code: number): CityWeather["condition"] {
  if (code <= 2) return "sunny"
  if (code === 3) return "cloudy"
  if (code >= 45 && code <= 48) return "cloudy"
  if (code >= 51) return "rainy"
  return "unknown"
}

function getWeatherIcon(condition: string, size = "w-4 h-4") {
  const baseClass = `${size} shrink-0`
  switch (condition) {
    case "sunny":
      return (
        <Sun className={cn(baseClass, "text-amber-400")} fill="currentColor" />
      )
    case "cloudy":
      return <Cloud className={cn(baseClass, "text-gray-400")} />
    case "rainy":
      return <CloudRain className={cn(baseClass, "text-blue-400")} />
    default:
      return <Thermometer className={cn(baseClass, "text-gray-500")} />
  }
}

function TemperatureWidget({
  cities,
  scrolled,
  dark,
  weatherLabel,
}: {
  cities: CityWeather[]
  scrolled: boolean
  dark: boolean
  weatherLabel: string
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            "flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 hover:scale-105",
            dark
              ? scrolled
                ? "bg-white/10 backdrop-blur-sm border border-transparent hover:bg-white/15 text-white/80 hover:text-white"
                : "bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white/80 hover:text-white"
              : scrolled
                ? "bg-gray-50/80 backdrop-blur-sm border border-transparent shadow-sm hover:bg-gray-100/80 text-gray-700 hover:text-gray-900"
                : "bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white/80 hover:text-white",
          )}
          aria-label={weatherLabel}
        >
          <Thermometer className="w-5 h-5" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="z-5010 w-72 p-0 bg-white/95 backdrop-blur-xl border border-gray-200/50 shadow-xl rounded-xl"
        align="end"
        sideOffset={8}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
            <Thermometer className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-base text-gray-900">
              {weatherLabel}
            </h3>
          </div>
          <div className="space-y-2">
            {cities.map((city) => (
              <div
                key={city.name}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white shadow-sm">
                    {getWeatherIcon(city.condition, "w-4 h-4")}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm text-gray-900">
                      {city.name}
                    </span>
                    <span className="text-xs text-gray-500 capitalize">
                      {city.condition}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-xl font-bold text-gray-900">
                    {Math.round(city.temp)}
                  </span>
                  <span className="text-xs text-gray-500">°C</span>
                </div>
              </div>
            ))}
          </div>
        </div>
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
  const shouldReduceMotion = useReducedMotion()
  const dark = variant === "dark"
  const t = useTranslations("navbar")
  const tCommon = useTranslations("common")
  const locale = useLocale()
  const isRtl = locale === "ar"

  const pathname = usePathname()
  const isHome = pathname === "/" || pathname === ""

  const resolveHref = (href: string) => {
    if (href.startsWith("#") && !isHome) return `/${href}`
    return href
  }

  const isCurrentPage = (href: string) =>
    !href.startsWith("#") && (pathname === href || pathname.startsWith(`${href}/`))

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cityTemperatures, setCityTemperatures] = useState<CityWeather[]>([
    { name: "Aswan", temp: 32, condition: "sunny" },
    { name: "Cairo", temp: 28, condition: "cloudy" },
    { name: "Luxor", temp: 35, condition: "sunny" },
  ])

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24)
    updateScrolled()
    window.addEventListener("scroll", updateScrolled, { passive: true })
    return () => window.removeEventListener("scroll", updateScrolled)
  }, [])

  useEffect(() => {
    async function fetchWeather() {
      try {
        const lats = CITY_COORDS.map((c) => c.lat).join(",")
        const lons = CITY_COORDS.map((c) => c.lon).join(",")
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code&timezone=auto`,
        )
        if (!res.ok) return
        const data = await res.json()
        // Open-Meteo returns array when multiple coords
        const results = Array.isArray(data) ? data : [data]
        const mapped = results.map(
          (
            d: { current: { temperature_2m: number; weather_code: number } },
            i: number,
          ) => ({
            name: CITY_COORDS[i].name,
            temp: d.current.temperature_2m,
            condition: weatherCodeToCondition(d.current.weather_code),
          }),
        )
        if (mapped.length > 0) setCityTemperatures(mapped)
      } catch {
        // keep fallback
      }
    }
    fetchWeather()
    const interval = setInterval(fetchWeather, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const langToggleClass = cn(
    "flex size-11 items-center justify-center rounded-xl transition-colors duration-200 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
    dark
      ? scrolled
        ? "bg-white/10 backdrop-blur-sm border border-transparent hover:bg-white/15 text-white/80 hover:text-white"
        : "bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white/80 hover:text-white"
      : scrolled
        ? "bg-gray-50/80 backdrop-blur-sm border border-transparent shadow-sm hover:bg-gray-100/80 text-gray-700 hover:text-gray-900"
        : "bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white/80 hover:text-white",
  )

  return (
    <motion.div
      animate={{
        y: scrolled && !shouldReduceMotion ? 6 : 0,
        scale: scrolled && !shouldReduceMotion ? 0.98 : 1,
      }}
      transition={{ type: "spring", stiffness: 280, damping: 32 }}
      style={{ transformOrigin: "top center" }}
      className={cn(
        "fixed z-5000 py-2 overflow-x-hidden transition-all duration-300 motion-reduce:transition-none",
        dark
          ? scrolled
            ? "top-2 start-3 end-3 mx-auto w-auto max-w-7xl rounded-2xl border border-transparent bg-neutral-900/90 px-1 shadow-xl shadow-black/15 backdrop-blur-xl sm:start-5 sm:end-5 md:px-3"
            : "top-0 start-0 end-0 w-full border-b border-white/5 bg-transparent md:bg-neutral-800/60 backdrop-blur-xl"
          : scrolled
            ? "top-2 start-3 end-3 mx-auto w-auto max-w-7xl rounded-2xl border border-transparent bg-brand-cream/95 px-1 shadow-xl shadow-black/15 backdrop-blur-xl sm:start-5 sm:end-5 md:px-3"
            : "top-0 start-0 end-0 w-full border-b border-transparent bg-transparent",
        mobileOpen && "pointer-events-none opacity-0",
        className,
      )}
    >
      {/* Desktop Navigation */}
      <div className="hidden md:flex w-full max-w-7xl mx-auto items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0 me-2 lg:me-4">
          <Image
            src="/logo.png"
            alt="Freego"
            width={160}
            height={160}
            priority
            className="h-14 lg:h-18 w-auto"
          />
        </Link>
        <Menu className="flex min-w-0 flex-1 items-center justify-center py-1">
          <div className="flex flex-wrap items-center justify-center gap-1 text-sm xl:gap-2 xl:text-base">
            {landingNavItems.map((navItem) => (
              <Link
                key={navItem.href}
                href={resolveHref(navItem.href)}
                className={cn(
                  "font-nav inline-flex min-h-10 items-center rounded-full px-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
                  dark
                    ? cn("text-white", isCurrentPage(navItem.href) && "bg-white/15", "hover:bg-white/10")
                    : scrolled
                      ? cn("text-neutral-900", isCurrentPage(navItem.href) && "bg-brand-blue/12", "hover:bg-black/5")
                      : cn("text-white", isCurrentPage(navItem.href) && "bg-white/15", "hover:bg-white/10"),
                )}
                aria-current={isCurrentPage(navItem.href) ? "page" : undefined}
              >
                {t(navItem.key)}
              </Link>
            ))}
          </div>
        </Menu>
        {/* Right side: Weather + Language */}
        <div className="shrink-0 hidden lg:flex items-center gap-3 ms-2">
          {SHOW_PLAN_TRIP_BUTTON && (
            <Button
              asChild
              className="min-h-11 rounded-full bg-brand-orange px-5 text-sm font-semibold text-white hover:bg-brand-orange/90"
            >
              <Link href="/plan-your-trip" aria-label={tCommon("planYourTrip")}>{tCommon("planYourTrip")}</Link>
            </Button>
          )}
          <TemperatureWidget
            cities={cityTemperatures}
            scrolled={scrolled}
            dark={dark}
            weatherLabel={t("weather")}
          />
          <LanguageToggle className={langToggleClass} />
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
            width={128}
            height={128}
            priority
            className="h-12 w-auto"
          />
        </Link>

        {/* Mobile Menu Trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              className="flex size-11 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach"
              aria-label={t("openMenu")}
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
            side={isRtl ? "left" : "right"}
            className={cn(
              "w-[85vw] sm:w-[350px] bg-black/80 backdrop-blur-xl p-0",
              isRtl ? "border-e border-white/20" : "border-s border-white/20",
            )}
          >
            <SheetHeader className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Image
                    src="/logo.png"
                    alt="Freego"
                    width={80}
                    height={26}
                    className="h-12 w-auto"
                  />
                </Link>
                <LanguageToggle className="text-white/80 hover:text-white text-sm font-semibold px-3 py-1.5 bg-white/10 rounded-lg" />
                <SheetTitle className="sr-only">
                  {t("navigationMenu")}
                </SheetTitle>
              </div>
            </SheetHeader>

            {/* Mobile Menu Content */}
            <div className="flex flex-col h-[calc(100%-80px)]">
              <div className="flex-1 overflow-y-auto py-4 px-2">
                <nav className="flex flex-col gap-1">
                  {landingNavItems.map((navItem) => (
                    <Link
                      key={navItem.href}
                      href={resolveHref(navItem.href)}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "font-nav flex min-h-12 items-center rounded-xl px-4 text-base text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
                        isCurrentPage(navItem.href) && "bg-white/10 font-semibold",
                      )}
                      aria-current={isCurrentPage(navItem.href) ? "page" : undefined}
                    >
                      {t(navItem.key)}
                    </Link>
                  ))}
                </nav>
                {SHOW_PLAN_TRIP_BUTTON && (
                  <div className="mt-4 px-3">
                    <Link
                      href="/plan-your-trip"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-orange py-3 text-base font-semibold text-white transition-colors hover:bg-brand-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {tCommon("planYourTrip")}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.div>
  )
}
