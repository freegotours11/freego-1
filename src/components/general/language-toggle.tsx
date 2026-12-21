"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { createPortal } from "react-dom"
import { useLocale } from "next-intl"
import { Check, ChevronDown } from "lucide-react"
import { LOCALE_LABELS, routing, type Locale } from "@/i18n/routing"

const LOCALE_PREFIX = new RegExp(`^/(?:${routing.locales.join("|")})(?=/|$)`)

/**
 * Language picker: a button showing the current language that opens a list of all site languages.
 * `portal` renders the list in document.body so a parent with overflow hidden (the fixed header)
 * cannot clip it.
 */
export default function LanguageToggle({
  className,
  portal = false,
}: {
  className?: string
  portal?: boolean
}) {
  const locale = useLocale() as Locale
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<CSSProperties>({})
  const wrapper = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!open) return
    const onMouseDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (wrapper.current?.contains(t) || list.current?.contains(t)) return
      setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const dismiss = () => setOpen(false)
    document.addEventListener("mousedown", onMouseDown)
    document.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", dismiss)
    window.addEventListener("scroll", dismiss, { passive: true })
    return () => {
      document.removeEventListener("mousedown", onMouseDown)
      document.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", dismiss)
      window.removeEventListener("scroll", dismiss)
    }
  }, [open])

  function toggle() {
    if (portal && wrapper.current) {
      const r = wrapper.current.getBoundingClientRect()
      const rtl = document.documentElement.dir === "rtl"
      setPos(
        rtl
          ? { position: "fixed", top: r.bottom + 8, left: r.left }
          : { position: "fixed", top: r.bottom + 8, right: window.innerWidth - r.right },
      )
    }
    setOpen((v) => !v)
  }

  function switchLocale(next: Locale) {
    setOpen(false)
    if (next === locale) return
    const pathname = window.location.pathname.replace(LOCALE_PREFIX, "") || "/"
    const localizedPath = pathname === "/" ? `/${next}` : `/${next}${pathname}`
    window.location.assign(`${localizedPath}${window.location.search}${window.location.hash}`)
  }

  const menu = (
    <ul
      ref={list}
      aria-label="Language"
      style={portal ? pos : undefined}
      className={`${portal ? "" : "absolute end-0 top-full mt-2"} z-[10000] min-w-36 overflow-hidden rounded-lg border border-border bg-background py-1 text-sm text-foreground shadow-lg`}
    >
      {routing.locales.map((l) => (
        <li key={l}>
          <button
            type="button"
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            onClick={() => switchLocale(l)}
            className="flex min-h-10 w-full items-center justify-between gap-3 px-3 text-start hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
          >
            <span>{LOCALE_LABELS[l].name}</span>
            {l === locale && <Check aria-hidden="true" className="size-4" />}
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        onClick={toggle}
        className={className}
        aria-expanded={open}
        aria-label={`Language: ${LOCALE_LABELS[locale].name}`}
      >
        <span className="inline-flex items-center gap-1">
          {LOCALE_LABELS[locale].short}
          <ChevronDown aria-hidden="true" className="size-3" />
        </span>
      </button>
      {open && (portal ? createPortal(menu, document.body) : menu)}
    </div>
  )
}
