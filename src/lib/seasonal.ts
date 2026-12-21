/**
 * Seasonal skins (Christmas, and later others such as Ramadan or Eid).
 *
 * The active season is decided in the browser, before first paint, by the inline
 * script in `components/seasonal/season-script.tsx`. It sets
 * `<html data-season="…">`, so every page (including statically cached ones)
 * switches on and off by itself on the right dates, with no redeploy.
 *
 * Preview any season on any date with `?season=christmas`; `?season=auto` goes
 * back to the date rules and `?season=off` hides seasonal skins for this tab.
 */

export const SEASON_TIME_ZONE = "Africa/Cairo"

export type SeasonId = "christmas"

export interface SeasonWindow {
  id: SeasonId
  /** Inclusive start, month is 1–12. */
  start: { month: number; day: number }
  /** Inclusive end, month is 1–12. May be in the next year (wraps over New Year). */
  end: { month: number; day: number }
}

/** Western Christmas, New Year and Coptic Christmas (7 January), in Cairo time. */
export const SEASONS: SeasonWindow[] = [
  { id: "christmas", start: { month: 12, day: 15 }, end: { month: 1, day: 8 } },
]

export const SEASON_PREVIEW_PARAM = "season"
export const SEASON_PREVIEW_STORAGE_KEY = "fg_season_preview"
export const SNOW_OFF_STORAGE_KEY = "fg_snow_off"
export const GREETING_CLOSED_STORAGE_KEY = "fg_season_greeting_closed"

/** Reads the season the inline script chose. Client-side only. */
export function getActiveSeason(): SeasonId | null {
  if (typeof document === "undefined") return null
  const value = document.documentElement.dataset.season
  return SEASONS.some((s) => s.id === value) ? (value as SeasonId) : null
}

/** Where the Christmas greeting card sends people. Change it here if the tour is renamed. */
export const CHRISTMAS_PROMO_HREF = "/packages/4-day-aswan-christmas-new-year-tour"
export const CHRISTMAS_MUSIC_SRC = "/seasonal/christmas-music.mp3"
