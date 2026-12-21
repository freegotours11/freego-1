"use client"

import { useEffect, useRef, useState } from "react"
import { useLocale } from "next-intl"
import { Check, ChevronDown } from "lucide-react"
import { LOCALE_LABELS, routing, type Locale } from "@/i18n/routing"

const LOCALE_PREFIX = new RegExp(`^/(?:${routing.locales.join("|")})(?=/|$)`)

/** Language picker: a button showing the current language that opens a list of all site languages. */
export default function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale() as Locale
  const [open, setOpen] = useState(false)
  const wrapper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") setOpen(false)
        return
      }
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [open])

  function switchLocale(next: Locale) {
    setOpen(false)
    if (next === locale) return
    const pathname = window.location.pathname.replace(LOCALE_PREFIX, "") || "/"
    const localizedPath = pathname === "/" ? `/${next}` : `/${next}${pathname}`
    window.location.assign(`${localizedPath}${window.location.search}${window.location.hash}`)
  }

  return (
    <div ref={wrapper} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={className}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${LOCALE_LABELS[locale].name}`}
      >
        <span className="inline-flex items-center gap-1">
          {LOCALE_LABELS[locale].short}
          <ChevronDown aria-hidden="true" className="size-3" />
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute end-0 top-full z-[10000] mt-2 min-w-36 overflow-hidden rounded-lg border border-border bg-background py-1 text-sm text-foreground shadow-lg"
        >
          {routing.locales.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <button
                type="button"
                lang={l}
                onClick={() => switchLocale(l)}
                className="flex min-h-10 w-full items-center justify-between gap-3 px-3 text-start hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
              >
                <span>{LOCALE_LABELS[l].name}</span>
                {l === locale && <Check aria-hidden="true" className="size-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
