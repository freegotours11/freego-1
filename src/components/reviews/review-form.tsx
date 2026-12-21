"use client"

import { useState, type FormEvent } from "react"
import { Star } from "lucide-react"
import { useTranslations } from "next-intl"

export default function ReviewForm() {
  const t = useTranslations("reviewsPage")
  const [name, setName] = useState("")
  const [content, setContent] = useState("")
  const [rating, setRating] = useState(0)
  const [website, setWebsite] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [hasError, setHasError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setHasError(false)
    setSubmitting(true)

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, content, rating, website }),
      })

      if (!response.ok) throw new Error("Review submission failed")
      setSubmitted(true)
    } catch {
      setHasError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="border-s-2 border-brand-orange ps-5" role="status">
        <h3 className="font-display text-xl">{t("successTitle")}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t("successMessage")}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="review-name" className="mb-2 block text-sm font-medium">
          {t("nameLabel")}
        </label>
        <input
          id="review-name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t("namePlaceholder")}
          className="min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-brand-orange/50"
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">{t("ratingLabel")}</legend>
        <div className="flex items-center gap-1" role="group" aria-label={t("ratingLabel")}>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              aria-label={t("starLabel", { rating: value })}
              aria-pressed={rating === value}
              onClick={() => setRating(value)}
              className="flex size-11 items-center justify-center rounded-md transition hover:bg-brand-peach/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <Star
                className={`size-6 ${value <= rating ? "fill-brand-orange text-brand-orange" : "text-muted-foreground/50"}`}
              />
            </button>
          ))}
        </div>
        <input type="hidden" name="rating" value={rating} required />
      </fieldset>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor="review-content" className="text-sm font-medium">
            {t("reviewLabel")}
          </label>
          <span className="text-xs tabular-nums text-muted-foreground">
            {content.length}/1200
          </span>
        </div>
        <textarea
          id="review-content"
          name="content"
          required
          minLength={10}
          maxLength={1200}
          rows={5}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder={t("reviewPlaceholder")}
          className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm leading-relaxed outline-none transition focus-visible:ring-2 focus-visible:ring-brand-orange/50"
        />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="review-website">Website</label>
        <input
          id="review-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {hasError && (
        <p className="text-sm text-destructive" role="alert">
          {t("errorMessage")}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || rating === 0}
        className="min-h-12 w-full rounded-lg bg-brand-orange-solid px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-solid/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? t("submitting") : t("submit")}
      </button>
    </form>
  )
}
