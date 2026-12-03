"use client"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function PackageTabNav({
  tabs,
}: {
  tabs: { id: string; label: string }[]
}) {
  const [active, setActive] = useState(tabs[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    )
    tabs.forEach((tab) => {
      const el = document.getElementById(tab.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [tabs])

  function scrollTo(id: string) {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top, behavior: "smooth" })
    }
  }

  return (
    <nav className="sticky top-20 lg:top-22 z-30 -mx-4 px-4 md:mx-0 md:px-0 bg-background/95 backdrop-blur border-b border-border mb-8">
      <div className="flex gap-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => scrollTo(tab.id)}
            className={cn(
              "whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors",
              active === tab.id
                ? "border-brand-green text-brand-green"
                : "border-transparent text-muted-foreground hover:text-foreground",
              "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
