import TurndownService from "turndown"
import { MARKDOWN_INTERNAL_HEADER } from "@/lib/agent/site"

// "Markdown for Agents": src/proxy.ts rewrites page requests that send
// `Accept: text/markdown` here. We render the page's HTML (the same response a
// browser gets) and convert its content to Markdown.

export const dynamic = "force-dynamic"

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
})
turndown.remove(["script", "style", "noscript", "template", "iframe", "video", "audio", "canvas", "form", "button", "dialog"])
turndown.remove((node) => node.nodeName.toLowerCase() === "svg")
// Images inside links (cards) become plain links; standalone images keep their alt text.
turndown.addRule("imagesWithAlt", {
  filter: "img",
  replacement: (_content, node) => {
    const element = node as HTMLElement
    const alt = element.getAttribute("alt")?.trim()
    const src = element.getAttribute("src")
    if (!alt || !src || src.startsWith("data:")) return ""
    return `![${alt}](${src})`
  },
})

function extractTag(html: string, tag: string) {
  const match = html.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"))
  return match?.[1]
}

function decodeEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
}

function cleanMarkdown(markdown: string) {
  const seen = new Set<string>()
  return markdown
    .split("\n")
    .map((line) => line.trimEnd())
    // Carousels render the same slide several times; drop repeated long lines.
    .filter((line) => {
      const key = line.trim()
      if (key.length < 40) return true
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const rawPath = requestUrl.searchParams.get("path") || "/"
  // Only same-origin paths; never let this become an open proxy.
  if (!rawPath.startsWith("/") || rawPath.startsWith("//") || rawPath.startsWith("/api")) {
    return new Response("Bad path", { status: 400 })
  }

  const target = new URL(rawPath, requestUrl.origin)
  let pageResponse: Response
  try {
    pageResponse = await fetch(target, {
      headers: {
        accept: "text/html",
        [MARKDOWN_INTERNAL_HEADER]: "1",
        "accept-language": request.headers.get("accept-language") ?? "en",
      },
      redirect: "follow",
      cache: "no-store",
    })
  } catch {
    return new Response("Could not render page", { status: 502 })
  }

  const html = await pageResponse.text()
  const finalUrl = new URL(pageResponse.url || target.toString())
  const title = decodeEntities(extractTag(html, "title")?.trim() ?? "")
  const description = decodeEntities(
    html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "",
  )
  const content = extractTag(html, "main") ?? extractTag(html, "body") ?? html

  let markdown = cleanMarkdown(turndown.turndown(content))
  // Make site-relative links absolute so they work outside the browser.
  markdown = markdown.replace(/\]\((\/(?!\/)[^)\s]*)\)/g, (_m, path) => `](${finalUrl.origin}${path})`)

  const frontMatter = [
    "---",
    `title: ${JSON.stringify(title)}`,
    description ? `description: ${JSON.stringify(description)}` : null,
    `url: ${finalUrl.toString()}`,
    "---",
    "",
  ]
    .filter((line) => line !== null)
    .join("\n")

  const body = `${frontMatter}\n${markdown}\n`

  return new Response(body, {
    status: pageResponse.status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Location": finalUrl.pathname,
      "x-markdown-tokens": String(Math.ceil(body.length / 4)),
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=3600",
    },
  })
}
