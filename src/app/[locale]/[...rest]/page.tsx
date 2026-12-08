import { notFound } from "next/navigation"

// Sends unknown /en/* and /ar/* paths to the localized not-found page
// (with navbar and footer) instead of Next.js's bare default 404.
export default function CatchAllNotFound() {
  notFound()
}
