"use client"
import { useEffect, useState } from "react"
import { Eye } from "lucide-react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

/**
 * Counts one view for this document (the server dedupes per visitor per 24h and ignores
 * bots) and shows the running total. The page itself stays static: the number arrives
 * from /api/views after the visitor has actually stayed on the page for a moment.
 */
export default function ViewCounter({
  type,
  id,
  className,
}: {
  type: "package" | "post"
  id: string
  className?: string
}) {
  const t = useTranslations("views")
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetch("/api/views", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
        signal: controller.signal,
        keepalive: true,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && typeof data.count === "number") setCount(data.count)
        })
        .catch(() => {})
    }, 1500)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [type, id])

  if (!count) return null

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm text-muted-foreground", className)}>
      <Eye className="size-4" aria-hidden="true" />
      {t("count", { count })}
    </span>
  )
}
