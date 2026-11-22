import { CORS_HEADERS } from "@/lib/agent/site"
import { findSkill, publishedSkills } from "@/lib/agent/skills"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return publishedSkills.map((skill) => ({ name: skill.name }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const skill = findSkill(name)
  if (!skill) return new Response("Not found", { status: 404 })

  return new Response(skill.content, {
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
