"use client"
import React, { useState, useEffect } from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { landingNavItems } from "@/data"
import Image from "next/image"
import { Link, usePathname } from "@/i18n/navigation"
import {
  Menu as MenuIcon,
  X,
  Thermometer,
  Sun,
  Cloud,
  CloudRain,
  Compass,
  MapPin,
  Star,
} from "lucide-react"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import LanguageToggle from "@/components/general/language-toggle"
import { useTranslations, useLocale } from "next-intl"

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

const MOBILE_QUICK_LINKS = [
  { href: "/experiences", key: "experiences", icon: Compass },
  { href: "/destinations", key: "destinations", icon: MapPin },
  { href: "/reviews", key: "customerReviews", icon: Star },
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
  onDarkSurface,
  weatherLabel,
}: {
  cities: CityWeather[]
  onDarkSurface: boolean
  weatherLabel: string
}) {

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            "flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 hover:scale-105",
            onDarkSurface
              ? "bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/15 text-white hover:text-white"
              : "bg-muted border border-border hover:bg-muted/70 text-foreground/80 hover:text-foreground",
          )}
          aria-label={weatherLabel}
        >
          <Thermometer className="w-5 h-5" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "z-5010 w-72 rounded-xl border p-0 shadow-xl backdrop-blur-xl",
          onDarkSurface
            ? "border-white/15 bg-neutral-900/95 text-white"
            : "border-foreground/10 bg-card text-foreground",
        )}
        align="end"
        sideOffset={8}
      >
        <div className="p-4">
          <div
            className={cn(
              "mb-4 flex items-center gap-2 border-b pb-3",
              onDarkSurface ? "border-white/15" : "border-foreground/15",
            )}
          >
            <Thermometer className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-semibold">
              {weatherLabel}
            </h3>
          </div>
          <div className="space-y-2">
            {cities.map((city) => (
              <div
                key={city.name}
                className={cn(
                  "flex items-center justify-between rounded-lg p-3 transition-colors",
                  onDarkSurface
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-foreground/5 hover:bg-foreground/10",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      onDarkSurface ? "bg-white/10" : "bg-foreground/5",
                    )}
                  >
                    {getWeatherIcon(city.condition, "w-4 h-4")}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      {city.name}
                    </span>
                    <span
                      className={cn(
                        "text-xs capitalize",
                        onDarkSurface ? "text-white/60" : "text-muted-foreground",
                      )}
                    >
                      {city.condition}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-xl font-bold">
                    {Math.round(city.temp)}
                  </span>
                  <span
                    className={cn(
                      "text-xs",
                      onDarkSurface ? "text-white/60" : "text-muted-foreground",
                    )}
                  >
                    °C
                  </span>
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
        "relative rounded-full border border-transparent bg-brand-green/30 shadow-input flex justify-center space-x-4 px-8 py-6"
      }
    >
      {children}
    </nav>
  )
}

/**
 * One navbar for every page.
 * - "overlay" (default): sits transparent over a photo hero at the top of the page.
 * - "solid": for pages that start on a light background (no photo hero).
 * Once the page scrolls, both turn into the same light, solid floating bar.
 */
export default function FloatingNav({
  className,
  variant = "overlay",
}: {
  className?: string
  variant?: "overlay" | "solid"
}) {
  const shouldReduceMotion = useReducedMotion()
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

  // Light, solid bar with dark text; otherwise transparent over a photo with white text.
  const solid = scrolled || variant === "solid"
  const onDark = !solid

  const langToggleClass = cn(
    "flex size-11 items-center justify-center rounded-xl transition-colors duration-200 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
    onDark
      ? "bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/15 text-white"
      : "bg-muted border border-border hover:bg-muted/70 text-foreground/80 hover:text-foreground",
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
        "fixed z-5000 py-2 overflow-x-hidden transition-[background-color,box-shadow,border-color] duration-150 motion-reduce:transition-none",
        scrolled
          ? "top-2 start-3 end-3 mx-auto w-auto max-w-7xl rounded-2xl border border-border bg-card/95 px-1 shadow-lg shadow-black/10 backdrop-blur-xl sm:start-5 sm:end-5 md:px-3"
          : solid
            ? "top-0 start-0 end-0 w-full bg-card/95 backdrop-blur-xl"
            : // No background or border of its own over a photo: any band here shows
              // as a hard line where the bar ends. The hero darkens its own top instead.
              "top-0 start-0 end-0 w-full bg-transparent",
        mobileOpen && "pointer-events-none opacity-0",
        className,
      )}
    >
      {/* Desktop Navigation */}
      <div className="hidden md:flex w-full max-w-7xl mx-auto items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0 me-2 lg:me-4">
          <span className="seasonal-logo">
            <Image
              src="/logo.webp"
              alt="FreeGo Tours"
              width={160}
              height={160}
              loading="eager"
              className={cn("h-14 lg:h-18 w-auto", onDark && "drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]")}
            />
          </span>
        </Link>
        <Menu className="flex min-w-0 flex-1 items-center justify-center py-1">
          <div className="flex flex-wrap items-center justify-center gap-0.5 text-[13px] min-[1100px]:gap-1 min-[1100px]:text-sm xl:gap-2 xl:text-base">
            {landingNavItems.map((navItem) => (
              <Link
                key={navItem.href}
                href={resolveHref(navItem.href)}
                className={cn(
                  "font-nav inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-2 min-[1100px]:px-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
                  onDark
                    ? cn("text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]", isCurrentPage(navItem.href) && "bg-white/15", "hover:bg-white/10")
                    : cn("text-foreground", isCurrentPage(navItem.href) && "bg-brand-orange/12", "hover:bg-foreground/5"),
                )}
                aria-current={isCurrentPage(navItem.href) ? "page" : undefined}
              >
                {t(navItem.key)}
              </Link>
            ))}
          </div>
        </Menu>
        {/* Right side: Weather + Language */}
        <div className="shrink-0 hidden md:flex items-center gap-2 xl:gap-3 ms-2">
          {SHOW_PLAN_TRIP_BUTTON && (
            <Button
              asChild
              className="hidden min-h-11 rounded-full bg-brand-orange-solid px-4 text-sm lg:inline-flex xl:px-5 font-semibold text-white hover:bg-brand-orange-solid/90"
            >
              <Link href="/plan-your-trip" aria-label={tCommon("planYourTrip")}>{tCommon("planYourTrip")}</Link>
            </Button>
          )}
          <div className="hidden lg:block">
            <TemperatureWidget
              cities={cityTemperatures}
              onDarkSurface={onDark}
              weatherLabel={t("weather")}
            />
          </div>
          <LanguageToggle className={langToggleClass} portal />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden flex items-center gap-1 py-1 transition-colors",
          scrolled
            ? "mx-0 justify-between px-1"
            : "mx-2 justify-between px-2 py-2 sm:mx-4 sm:px-4",
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className={cn("flex shrink-0 items-center gap-2", scrolled && "max-[380px]:hidden")}
        >
          <span className="seasonal-logo">
            <Image
              src="/logo.webp"
              alt="FreeGo Tours"
              width={128}
              height={128}
              loading="eager"
              className={cn("w-auto", scrolled ? "h-9" : "h-12", onDark && "drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]")}
            />
          </span>
          <span
            className={cn(
              "hidden whitespace-nowrap font-display text-sm min-[520px]:inline",
              onDark ? "text-white" : "text-foreground",
            )}
          >
            Free Go Tours
          </span>
        </Link>

        {scrolled && !mobileOpen && (
          <nav
            aria-label={t("quickLinks")}
            className="flex min-w-0 flex-1 items-center justify-end gap-0.5"
          >
            {MOBILE_QUICK_LINKS.map(({ href, key, icon: Icon }) => {
              const active = isCurrentPage(href)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  aria-label={t(key)}
                  title={t(key)}
                  className={cn(
                    "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach",
                    active
                      ? "border-brand-green/20 bg-brand-green/10 text-brand-green"
                      : "border-border bg-card text-foreground hover:bg-muted",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </Link>
              )
            })}
            <Link
              href="/plan-your-trip"
              className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-lg bg-brand-orange-solid px-3 text-[13px] font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach"
            >
              {tCommon("planYourTrip")}
            </Link>
          </nav>
        )}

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
                  onDark
                    ? "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
                    : "text-foreground",
                )}
              />
            </button>
          </SheetTrigger>
          <SheetContent
            showCloseButton={false}
            side={isRtl ? "left" : "right"}
            className={cn(
              "w-[85vw] sm:w-[350px] bg-black/80 backdrop-blur-xl p-0",
              isRtl ? "border-e border-white/20" : "border-s border-white/20",
            )}
          >
            <SheetHeader className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <span className="seasonal-logo">
                    <Image
                      src="/logo.webp"
                      alt="FreeGo Tours"
                      width={80}
                      height={26}
                      className="h-12 w-auto"
                    />
                  </span>
                </Link>
                <div className="flex items-center gap-2">
                  <LanguageToggle className="flex min-h-11 items-center rounded-lg bg-white/10 px-3 text-sm font-semibold text-white/90 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach" />
                  <SheetClose
                    className="flex size-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-peach"
                    aria-label={t("closeMenu")}
                  >
                    <X aria-hidden="true" className="size-5" />
                  </SheetClose>
                </div>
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
                      className="flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-orange-solid py-3 text-base font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
