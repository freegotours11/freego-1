"use client"
import { useSyncExternalStore, type ReactNode } from "react"

const CITIES = ["aswan", "luxor"] as const
type City = (typeof CITIES)[number]

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/**
 * Aswan / Luxor switch over the homepage trip rows. Both rows are in the HTML;
 * the hero buttons link to #city-aswan / #city-luxor, so they select a tab too.
 */
export default function CityTabs({ labels, panels }: { labels: Record<City, string>; panels: Record<City, ReactNode> }) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "")
  const selected: City = hash === "#city-luxor" ? "luxor" : "aswan"

  function select(city: City) {
    window.history.replaceState(window.history.state, "", `#city-${city}`)
    window.dispatchEvent(new HashChangeEvent("hashchange"))
  }

  return (
    <div className="relative">
      {CITIES.map((city) => (
        <span key={city} id={`city-${city}`} className="absolute -top-24" />
      ))}
      <div className="flex justify-center gap-3 px-4 pt-8">
        {CITIES.map((city) => (
          <button
            key={city}
            type="button"
            aria-pressed={selected === city}
            onClick={() => select(city)}
            className={`min-h-12 min-w-32 rounded-full border px-6 font-semibold ${selected === city ? "border-transparent bg-brand-orange-solid text-white" : "border-border bg-card"}`}
          >
            {labels[city]}
          </button>
        ))}
      </div>
      {CITIES.map((city) => (
        <div key={city} hidden={selected !== city}>
          {panels[city]}
        </div>
      ))}
    </div>
  )
}
