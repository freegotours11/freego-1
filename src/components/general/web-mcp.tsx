"use client"

import { useEffect } from "react"

// WebMCP (https://webmachinelearning.github.io/webmcp/): exposes the site's
// tools to AI agents running in the browser via document/navigator.modelContext.
// The tools call the site's MCP server, so browser agents and remote agents
// see the same data. Does nothing in browsers without WebMCP.

interface ToolDefinition {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: Record<string, unknown>
  execute: (input: Record<string, unknown>) => Promise<unknown>
}

interface ModelContext {
  registerTool: (tool: ToolDefinition, options?: { signal?: AbortSignal }) => unknown
}

const localeSchema = { type: "string", enum: ["en", "ar"], description: "Response language." }

async function callMcpTool(name: string, args: Record<string, unknown>) {
  const response = await fetch("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method: "tools/call", params: { name, arguments: args } }),
  })
  const payload = await response.json()
  if (payload.error) throw new Error(payload.error.message)
  return payload.result
}

function currentLocale() {
  return document.documentElement.lang === "ar" ? "ar" : "en"
}

function proxyTool(name: string, description: string, properties: Record<string, unknown>, required: string[] = []): ToolDefinition {
  return {
    name,
    description,
    inputSchema: { type: "object", properties: { ...properties, locale: localeSchema }, required },
    annotations: { readOnlyHint: true },
    execute: (input) => callMcpTool(name, { locale: currentLocale(), ...input }),
  }
}

const tools: ToolDefinition[] = [
  proxyTool(
    "search_tours",
    "Search FreeGo Tours' Egypt tour packages by text, destination slug, category slug or max price (USD).",
    {
      query: { type: "string" },
      destination: { type: "string" },
      category: { type: "string" },
      maxPrice: { type: "number" },
      limit: { type: "integer", minimum: 1, maximum: 50 },
    },
  ),
  proxyTool("get_tour", "Get a tour's itinerary, price, inclusions and booking link by slug.", { slug: { type: "string" } }, ["slug"]),
  proxyTool("list_destinations", "List destinations with slugs for search_tours.", {}),
  proxyTool("list_categories", "List tour categories with slugs for search_tours.", {}),
  proxyTool("get_contact_info", "Get FreeGo Tours contact details and how to book.", {}),
  {
    name: "open_tour_page",
    description: "Open a tour's page on this site for the user, by slug.",
    inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
    async execute(input) {
      const slug = String(input.slug ?? "").replace(/[^a-z0-9-]/gi, "")
      if (!slug) throw new Error("slug is required")
      window.location.assign(`/${currentLocale()}/packages/${slug}`)
      return { opened: true }
    },
  },
  {
    name: "open_trip_request_form",
    description: "Open the plan-your-trip form so the user can send a trip request to FreeGo Tours.",
    inputSchema: { type: "object", properties: {} },
    async execute() {
      window.location.assign(`/${currentLocale()}/plan-your-trip`)
      return { opened: true }
    },
  },
]

export default function WebMcp() {
  useEffect(() => {
    const context =
      (document as unknown as { modelContext?: ModelContext }).modelContext ??
      (navigator as unknown as { modelContext?: ModelContext }).modelContext
    if (!context?.registerTool) return

    const controller = new AbortController()
    for (const tool of tools) {
      try {
        void Promise.resolve(context.registerTool(tool, { signal: controller.signal })).catch(() => {})
      } catch {
        // A tool with this name may already be registered (e.g. after fast refresh).
      }
    }
    return () => controller.abort()
  }, [])

  return null
}
