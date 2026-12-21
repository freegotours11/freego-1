"use client"
import { useEffect, useRef } from "react"
import { useLocale } from "next-intl"

/** Google's public test key: always passes and shows a "for testing only" notice. */
const TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || TEST_SITE_KEY

interface Grecaptcha {
  ready: (cb: () => void) => void
  render: (
    el: HTMLElement,
    options: {
      sitekey: string
      theme?: "light" | "dark"
      callback: (token: string) => void
      "expired-callback": () => void
      "error-callback": () => void
    },
  ) => number
  reset: (id?: number) => void
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha
  }
}

let scriptPromise: Promise<Grecaptcha> | null = null

function loadRecaptcha(hl: string): Promise<Grecaptcha> {
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise<Grecaptcha>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = `https://www.google.com/recaptcha/api.js?render=explicit&hl=${hl}`
    script.async = true
    script.onload = () => {
      const g = window.grecaptcha
      if (g) g.ready(() => resolve(g))
      else reject(new Error("reCAPTCHA unavailable"))
    }
    script.onerror = () => reject(new Error("reCAPTCHA failed to load"))
    document.head.appendChild(script)
  }).catch((error) => {
    scriptPromise = null
    throw error
  })
  return scriptPromise
}

/**
 * The "I'm not a robot" checkbox. `onChange` gets the token when ticked, and null when the
 * token expires or errors. Change `resetSignal` to clear it (tokens work only once).
 */
export default function RecaptchaCheckbox({
  onChange,
  resetSignal,
}: {
  onChange: (token: string | null) => void
  resetSignal: number
}) {
  const locale = useLocale()
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<number | null>(null)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    let cancelled = false
    const holder = document.createElement("div")
    containerRef.current?.appendChild(holder)

    loadRecaptcha(locale === "ar" ? "ar" : "en")
      .then((g) => {
        if (cancelled) return
        widgetId.current = g.render(holder, {
          sitekey: SITE_KEY,
          theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
          callback: (token) => onChangeRef.current(token),
          "expired-callback": () => onChangeRef.current(null),
          "error-callback": () => onChangeRef.current(null),
        })
      })
      .catch(() => onChangeRef.current(null))

    return () => {
      cancelled = true
      widgetId.current = null
      holder.remove()
    }
  }, [locale])

  useEffect(() => {
    if (resetSignal > 0 && widgetId.current !== null) {
      window.grecaptcha?.reset(widgetId.current)
    }
  }, [resetSignal])

  return <div ref={containerRef} className="flex min-h-[78px] justify-center overflow-x-auto" />
}
