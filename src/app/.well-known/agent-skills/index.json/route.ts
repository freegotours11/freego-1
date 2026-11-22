import { CORS_HEADERS } from "@/lib/agent/site"
import { publishedSkills, skillDigest, skillUrl } from "@/lib/agent/skills"

// Agent Skills Discovery index (RFC v0.2.0).
export const dynamic = "force-static"

export function GET() {
  const index = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: publishedSkills.map((skill) => ({
      name: skill.name,
      type: "skill-md",
      description: skill.description,
      url: skillUrl(skill.name),
      digest: skillDigest(skill.content),
    })),
  }

  return Response.json(index, {
    headers: { ...CORS_HEADERS, "Cache-Control": "public, max-age=3600" },
  })
}
