import { getCategories, getDestinations, getPackages, getPosts } from "@/lib/sanity/fetch"
import { MCP_ENDPOINT, OPENAPI_URL, SITE_DESCRIPTION, SITE_URL } from "@/lib/agent/site"

// llms.txt (https://llmstxt.org): a Markdown map of the site for language models.
export const revalidate = 3600

export async function GET() {
  const [destinations, categories, packages, posts] = await Promise.all([
    getDestinations().catch(() => []),
    getCategories().catch(() => []),
    getPackages().catch(() => []),
    getPosts().catch(() => []),
  ])

  const en = `${SITE_URL}/en`
  const lines: string[] = [
    "# FreeGo Tours",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "The site is available in English (/en), Arabic (/ar), Spanish (/es), French (/fr) and German (/de). Any page returns Markdown when requested with `Accept: text/markdown`.",
    "",
    "## Main pages",
    "",
    `- [Home](${en}): overview, featured tours and destinations`,
    `- [Experiences](${en}/experiences): all tour packages with prices and durations`,
    `- [Destinations](${en}/destinations): Aswan, Luxor, Cairo and more`,
    `- [Plan your trip](${en}/plan-your-trip): trip request form`,
    `- [Reviews](${en}/reviews): traveller reviews`,
    `- [Blog](${en}/blog): Egypt travel guides`,
    `- [Contact](${en}/contact): email, phone and WhatsApp`,
    "",
  ]

  if (destinations.length) {
    lines.push("## Destinations", "")
    for (const d of destinations) {
      if (!d.slug?.current) continue
      lines.push(`- [${d.title}](${en}/destinations/${d.slug.current})${d.description ? `: ${d.description.replace(/\s+/g, " ").slice(0, 160)}` : ""}`)
    }
    lines.push("")
  }

  if (categories.length) {
    lines.push("## Tour categories", "")
    for (const c of categories) {
      if (!c.slug?.current) continue
      lines.push(`- [${c.title}](${en}/categories/${c.slug.current})`)
    }
    lines.push("")
  }

  if (packages.length) {
    lines.push("## Tours", "")
    for (const p of packages) {
      if (!p.slug?.current) continue
      const facts = [p.duration, p.priceFrom ? `from $${p.priceFrom}` : p.price].filter(Boolean).join(", ")
      lines.push(`- [${p.title}](${en}/packages/${p.slug.current})${facts ? ` (${facts})` : ""}${p.excerpt ? `: ${p.excerpt.replace(/\s+/g, " ").slice(0, 160)}` : ""}`)
    }
    lines.push("")
  }

  if (posts.length) {
    lines.push("## Travel guides", "")
    for (const p of posts) {
      if (!p.slug?.current) continue
      lines.push(`- [${p.title}](${en}/blog/${p.slug.current})`)
    }
    lines.push("")
  }

  lines.push(
    "## For AI agents",
    "",
    `- [MCP server](${MCP_ENDPOINT}): read-only tools to search tours (Streamable HTTP, no auth)`,
    `- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json)`,
    `- [OpenAPI](${OPENAPI_URL}): trip-request API`,
    `- [Agent skill](${SITE_URL}/.well-known/agent-skills/plan-egypt-trip/SKILL.md): how to plan and request a trip`,
    "",
  )

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
