import {
  CORS_HEADERS,
  LLMS_TXT_URL,
  OPENAPI_URL,
  SERVER_CARD_URL,
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_URL,
  SKILLS_INDEX_URL,
} from "@/lib/agent/site"

// ARD (Agentic Resource Discovery) capability manifest.
// https://agenticresourcediscovery.org
export const dynamic = "force-static"

const urn = (namespace: string, name: string) => `urn:air:${SITE_DOMAIN}:${namespace}:${name}`

const catalog = {
  specVersion: "1.0",
  host: {
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    contact: "info@freegotours.com",
  },
  entries: [
    {
      id: urn("mcp", "tours"),
      displayName: "FreeGo Tours MCP server",
      description: "Search Egypt tours, read itineraries and prices, list destinations and get booking contacts.",
      type: "application/mcp-server-card+json",
      url: SERVER_CARD_URL,
      representativeQueries: [
        "Find a 3-day tour in Aswan and Luxor",
        "What does the Abu Simbel day trip include?",
        "Nile cruise packages from Luxor to Aswan under $800",
        "How do I book a tour with FreeGo Tours?",
      ],
    },
    {
      id: urn("openapi", "public-api"),
      displayName: "FreeGo Tours public API",
      description: "OpenAPI description of the trip-request (booking) API and the MCP endpoint.",
      type: "application/openapi+json",
      url: OPENAPI_URL,
      representativeQueries: [
        "Send a trip request to FreeGo Tours",
        "Request a quote for an Egypt tour",
      ],
    },
    {
      id: urn("skill", "plan-egypt-trip"),
      displayName: "Plan an Egypt trip (agent skill)",
      description: "Step-by-step instructions for agents to find, compare and request FreeGo Tours trips.",
      type: "application/json",
      url: SKILLS_INDEX_URL,
      representativeQueries: [
        "Plan a trip to Egypt",
        "Compare Egypt tour packages",
        "Book a tour in Luxor",
      ],
    },
    {
      id: urn("docs", "llms-txt"),
      displayName: "llms.txt site guide",
      description: "Markdown overview of the site's pages for language models.",
      type: "text/markdown",
      url: LLMS_TXT_URL,
      representativeQueries: [
        "What tours does FreeGo Tours offer?",
        "Which Egyptian destinations does FreeGo Tours cover?",
      ],
    },
  ],
}

export function GET() {
  return Response.json(catalog, {
    headers: { ...CORS_HEADERS, "Cache-Control": "public, max-age=3600" },
  })
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}
