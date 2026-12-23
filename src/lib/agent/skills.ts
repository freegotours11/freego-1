import { createHash } from "node:crypto"
import { MCP_ENDPOINT, OPENAPI_URL, SITE_URL } from "./site"

// Agent Skills published at /.well-known/agent-skills/<name>/SKILL.md and
// indexed at /.well-known/agent-skills/index.json (Agent Skills Discovery RFC v0.2.0).

export interface PublishedSkill {
  name: string
  description: string
  content: string
}

const planEgyptTrip = `---
name: plan-egypt-trip
description: Find, compare and request FreeGo Tours trips in Egypt (Aswan, Luxor, Cairo, Nile cruises, Red Sea). Use when a user wants Egypt tour options, prices, itineraries or to send a trip request to FreeGo Tours.
---

# Plan an Egypt trip with FreeGo Tours

FreeGo Tours (${SITE_URL}) is an Egyptian travel agency for tours in Aswan, Luxor,
Cairo, Alexandria, the Red Sea and Marsa Alam. Content is available in English (\`en\`) and Arabic (\`ar\`).

## 1. Find tours

Preferred: the MCP server at \`${MCP_ENDPOINT}\` (Streamable HTTP, no auth). Tools:

- \`search_tours\` — filter by \`query\`, \`destination\`, \`category\`, \`maxPrice\` (USD), \`locale\`
- \`get_tour\` — full itinerary, highlights, inclusions/exclusions for a \`slug\`
- \`list_destinations\`, \`list_categories\` — slugs for filtering
- \`list_blog_posts\` — Egypt travel guides
- \`get_contact_info\` — email, phone, WhatsApp and booking links

Without MCP: every page returns Markdown when requested with \`Accept: text/markdown\`,
for example \`${SITE_URL}/en/experiences\` (all tours) or \`${SITE_URL}/en/destinations\`.
See \`${SITE_URL}/llms.txt\` for the site map.

## 2. Present options

Give the user title, duration, "price from" (USD per person unless stated otherwise),
highlights and the tour URL. Prices are indicative; final prices are confirmed by FreeGo Tours.

## 3. Send a trip request (only when the user asks)

Trip requests are not instant bookings: the FreeGo team replies to confirm.

- Human path: send the user to \`${SITE_URL}/en/plan-your-trip\` or WhatsApp from \`get_contact_info\`.
- API path: \`POST ${SITE_URL}/api/booking\` with JSON \`{ name, email, from, to, adults, children, infants, destinations, nationality, code, mobile, requirements }\`
  (\`name\`, \`from\`, and \`email\` or \`mobile\` required; dates as YYYY-MM-DD). Schema: \`${OPENAPI_URL}\`.
  Confirm every detail with the user before sending, and never send a request they did not ask for.
`

export const publishedSkills: PublishedSkill[] = [
  {
    name: "plan-egypt-trip",
    description:
      "Find, compare and request FreeGo Tours trips in Egypt (Aswan, Luxor, Cairo, Nile cruises, Red Sea) using the site's MCP server, Markdown pages and trip-request API.",
    content: planEgyptTrip,
  },
]

export function skillUrl(name: string) {
  return `${SITE_URL}/.well-known/agent-skills/${name}/SKILL.md`
}

export function skillDigest(content: string) {
  return `sha256:${createHash("sha256").update(content, "utf8").digest("hex")}`
}

export function findSkill(name: string) {
  return publishedSkills.find((skill) => skill.name === name)
}
