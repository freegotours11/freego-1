"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTranslations } from "next-intl"
import { Music, Snowflake, VolumeX, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import {
  CHRISTMAS_MUSIC_SRC,
  CHRISTMAS_PROMO_HREF,
  SNOW_OFF_STORAGE_KEY,
  getActiveSeason,
} from "@/lib/seasonal"

function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, value)
  } catch {
    // storage blocked: the choice lasts for this page view only
  }
}

/* ------------------------------------------------------------------ */
/* Snow                                                                */
/* ------------------------------------------------------------------ */

interface Flake {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  phase: number
  alpha: number
}

function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    const flakes: Flake[] = []
    let frame = 0
    let last = performance.now()

    const makeFlake = (anywhere: boolean): Flake => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      r: 1 + Math.random() * 2.6,
      speed: 18 + Math.random() * 42,
      drift: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.5,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Light snow: about one flake per 14,000 px², capped for phones.
      const target = Math.min(Math.round((width * height) / 14000), width < 768 ? 45 : 110)
      while (flakes.length < target) flakes.push(makeFlake(true))
      flakes.length = target
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        f.phase += dt
        f.y += f.speed * dt
        f.x += Math.sin(f.phase) * f.drift * dt
        if (f.y > height + 10) Object.assign(f, makeFlake(false))
        if (f.x > width + 10) f.x = -10
        if (f.x < -10) f.x = width + 10
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`
        ctx.fill()
      }
      frame = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      cancelAnimationFrame(frame)
      if (!document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    resize()
    frame = requestAnimationFrame(tick)
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4999] drop-shadow-[0_0_2px_rgba(0,0,0,0.25)]"
    />
  )
}

/* ------------------------------------------------------------------ */
/* String lights along the top edge (fade away once the page scrolls)  */
/* ------------------------------------------------------------------ */

function Garland() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const update = () => setHidden(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <div
      aria-hidden="true"
      className={cn(
        "seasonal-garland pointer-events-none fixed inset-x-0 top-0 z-[4998] h-[34px] transition-opacity duration-500",
        hidden && "opacity-0",
      )}
    >
      <span className="seasonal-garland__glow seasonal-garland__glow--a" />
      <span className="seasonal-garland__glow seasonal-garland__glow--b" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Greeting card                                                       */
/* ------------------------------------------------------------------ */

function Greeting({
  snowOn,
  onToggleSnow,
  canAnimate,
  musicOn,
  onToggleMusic,
}: {
  snowOn: boolean
  onToggleSnow: () => void
  canAnimate: boolean
  musicOn: boolean
  onToggleMusic: () => void
}) {
  const t = useTranslations("seasonal.christmas")
  const [open, setOpen] = useState(false)

  // Wait until the visitor scrolls past the hero, so the card never covers its buttons.
  // Closing it only hides it for the current page view: it comes back on the next
  // load, by request, so the seasonal offer keeps its reach. The snow setting is
  // separate and does stay saved.
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.6) return
      setOpen(true)
      window.removeEventListener("scroll", onScroll)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const close = () => {
    setOpen(false)
  }

  if (!open) return null

  return (
    <aside
      aria-label={t("title")}
      className={cn(
        "fixed bottom-4 start-4 z-40 w-[min(20rem,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-4 duration-500",
        // Never stack on top of the cookie banner or the mobile WhatsApp bar.
        "[body:has([data-cookie-banner])_&]:hidden max-lg:[body:has([data-sticky-wa])_&]:bottom-24",
      )}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#7a1018] p-4 pe-10 text-white shadow-2xl shadow-black/30">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -end-3 size-20 rotate-[-12deg] bg-[url('/seasonal/holly.svg')] bg-contain bg-no-repeat opacity-80"
        />
        <button
          type="button"
          onClick={close}
          aria-label={t("close")}
          className="absolute end-2 top-2 flex size-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
        <p className="font-display text-lg leading-tight">{t("title")}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-white/90">{t("message")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href={CHRISTMAS_PROMO_HREF}
            onClick={close}
            className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#7a1018] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#7a1018]"
          >
            {t("cta")}
          </Link>
          {canAnimate && (
            <button
              type="button"
              onClick={onToggleSnow}
              aria-pressed={snowOn}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/40 px-3 text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Snowflake className="size-4" aria-hidden="true" />
              {snowOn ? t("snowOff") : t("snowOn")}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/40 px-3 text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {musicOn ? (
              <VolumeX className="size-4" aria-hidden="true" />
            ) : (
              <Music className="size-4" aria-hidden="true" />
            )}
            {musicOn ? t("musicOff") : t("musicOn")}
          </button>
        </div>
      </div>
    </aside>
  )
}

/* ------------------------------------------------------------------ */

const MOTION = "(prefers-reduced-motion: no-preference)"
const noopSubscribe = () => () => {}
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION)
  mq.addEventListener("change", cb)
  return () => mq.removeEventListener("change", cb)
}

export default function ChristmasEffects() {
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const canAnimate = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION).matches, () => false)
  const [snowChoice, setSnowChoice] = useState<boolean | null>(null)
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Browsers block sound until the visitor asks for it, so music only starts from a
  // click, and the file is not downloaded before that.
  const toggleMusic = () => {
    if (musicOn) {
      audioRef.current?.pause()
      setMusicOn(false)
      return
    }
    if (!audioRef.current) {
      const audio = new Audio(CHRISTMAS_MUSIC_SRC)
      audio.loop = true
      audio.volume = 0.35
      audio.addEventListener("error", () => setMusicOn(false))
      audioRef.current = audio
    }
    setMusicOn(true)
    audioRef.current.play().catch(() => setMusicOn(false))
  }

  useEffect(() => () => audioRef.current?.pause(), [])

  if (!isClient || getActiveSeason() !== "christmas") return null
  const snowOn = snowChoice ?? readStorage(SNOW_OFF_STORAGE_KEY) !== "1"

  const toggleSnow = () => {
    const next = !snowOn
    setSnowChoice(next)
    writeStorage(SNOW_OFF_STORAGE_KEY, next ? null : "1")
  }

  return (
    <>
      <Garland />
      {canAnimate && snowOn && <Snowfall />}
      <Greeting
        snowOn={snowOn}
        onToggleSnow={toggleSnow}
        canAnimate={canAnimate}
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
      />
    </>
  )
}
