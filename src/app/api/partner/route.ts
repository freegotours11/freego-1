import { NextResponse } from "next/server"
import { z } from "zod"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"
import { verifyRecaptcha } from "@/lib/recaptcha"
import { getTransporter } from "@/lib/mail"

const isRateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 3 })
const line = z.string().trim().max(200).regex(/^[^\p{Cc}]*$/u)

const schema = z.object({
  company: line.min(1),
  name: line.min(1),
  email: z.email().max(254),
  country: line.optional(),
  services: line.optional(),
  whatsapp: line.optional(),
  message: z.string().trim().max(2000).optional(),
  hp: z.string().max(200).optional(),
  recaptchaToken: z.string().min(20).max(4096),
})

export async function POST(request: Request) {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 })
  }
  const raw = await request.text().catch(() => "")
  if (raw.length > 16 * 1024) return NextResponse.json({ error: "Request too large." }, { status: 413 })
  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
  const parsed = schema.safeParse(json)
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  const { company, name, email, country, services, whatsapp, message, hp, recaptchaToken } = parsed.data
  if (hp) return NextResponse.json({ success: true })

  const captcha = await verifyRecaptcha(recaptchaToken, getClientIp(request))
  if (captcha === "failed") return NextResponse.json({ error: "Captcha failed." }, { status: 400 })
  const mailer = getTransporter()
  if (captcha === "not-configured" || !mailer) {
    return NextResponse.json({ error: "Temporarily unavailable." }, { status: 503 })
  }
  try {
    await mailer.sendMail({
      from: `"FreeGo Tours" <${process.env.SMTP_USER}>`,
      to: process.env.BOOKING_EMAIL || "info@freegotours.com",
      replyTo: email,
      subject: `${captcha === "unavailable" ? "[UNVERIFIED] " : ""}Partner enquiry: ${company}`,
      text: [`Company: ${company}`, `Name: ${name}`, `Email: ${email}`, `Country: ${country || "-"}`, `Services needed: ${services || "-"}`, `WhatsApp: ${whatsapp || "-"}`, "", message || ""].join("\n"),
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[partner] sendMail failed", (error as Error).message)
    return NextResponse.json({ error: "Could not send." }, { status: 500 })
  }
}
