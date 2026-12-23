import { NextResponse } from "next/server"
import nodemailer, { type Transporter } from "nodemailer"
import { z } from "zod"
import { createRateLimiter, getClientIp } from "@/lib/rate-limit"
import { verifyRecaptcha } from "@/lib/recaptcha"

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const isRateLimited = createRateLimiter({ windowMs: RATE_LIMIT_WINDOW_MS, max: 5 })
const MAX_BODY_CHARS = 16 * 1024

const singleLine = /^[^\p{Cc}]*$/u
const optionalLine = (max: number) =>
  z.string().trim().max(max).regex(singleLine).optional().nullable().transform((v) => v || undefined)
const isoDate = z.iso.date()
const count = z.number().int().min(0).max(50)

const bookingSchema = z
  .object({
    name: z.string().trim().min(1).max(100).regex(singleLine),
    email: z.union([z.email().max(254), z.literal("")]).optional().transform((v) => v || undefined),
    nationality: optionalLine(80),
    code: optionalLine(8),
    mobile: optionalLine(30),
    destinations: optionalLine(500),
    from: isoDate,
    to: z.union([isoDate, z.literal("")]).optional().nullable().transform((v) => v || undefined),
    adults: count.default(0),
    children: count.default(0),
    infants: count.default(0),
    requirements: z.string().trim().max(2000).optional().nullable().transform((v) => v || undefined),
    hp: z.string().max(200).optional(), // honeypot
    page: optionalLine(300),
    recaptchaToken: z.string().min(20).max(4096),
  })
  .refine((d) => !d.to || d.to >= d.from, { path: ["to"] })
  .refine(
    (d) =>
      Boolean(d.email) ||
      ((d.mobile?.replace(/\D/g, "").length ?? 0) >= 6 && (Boolean(d.code) || /^(\+|00)/.test(d.mobile ?? ""))),
    { path: ["mobile"] },
  )

let transporter: Transporter | null = null
function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null
  transporter ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
  return transporter
}

const HTML_ESCAPE_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (character) => HTML_ESCAPE_ENTITIES[character])
}

export async function POST(request: Request) {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many booking requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000) } },
    )
  }

  const raw = await request.text().catch(() => "")
  if (raw.length > MAX_BODY_CHARS) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 })
  }
  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const parsed = bookingSchema.safeParse(json)
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path.join(".") || "request"
    return NextResponse.json(
      { error: `Please check the ${field} field and try again.` },
      { status: 400 },
    )
  }
  const {
    name, email, nationality, code, mobile, destinations,
    from, to, adults, children, infants, requirements, hp, page, recaptchaToken,
  } = parsed.data

  if (hp) {
    console.warn("[booking] honeypot triggered")
    return NextResponse.json({ success: true })
  }

  const captcha = await verifyRecaptcha(recaptchaToken, getClientIp(request))
  if (captcha === "not-configured") {
    console.error("[booking] RECAPTCHA_SECRET_KEY is not configured")
    return NextResponse.json(
      { error: "Booking is temporarily unavailable. Please email us." },
      { status: 503 },
    )
  }
  if (captcha === "failed") {
    return NextResponse.json(
      { error: "Please confirm you are not a robot and try again." },
      { status: 400 },
    )
  }
  // Google unreachable: do not lose a real enquiry, but flag it in the email.
  const unverified = captcha === "unavailable"

  const mailer = getTransporter()
  if (!mailer) {
    console.error("[booking] SMTP is not configured")
    return NextResponse.json(
      { error: "Booking is temporarily unavailable. Please email us." },
      { status: 503 },
    )
  }
  const safeRequirements = requirements ?? ""

  // Build the email
  const pax = [
    `${adults || 0} ${(adults || 0) === 1 ? "adult" : "adults"}`,
    children > 0
      ? `${children} ${children === 1 ? "child" : "children"}`
      : null,
    infants > 0
      ? `${infants} ${infants === 1 ? "infant" : "infants"}`
      : null,
  ]
    .filter(Boolean)
    .join(", ")

  const phone = mobile ? `${code || ""} ${mobile}`.trim() : "—"
  const dateRange = to ? `${from} → ${to}` : from

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <div style="background: #16294e; padding: 24px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 600;">
          ✈️ New Trip Booking Request
        </h1>
      </div>

      <div style="padding: 28px 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 15px; color: #374151;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; width: 140px; vertical-align: top;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(name)}</td>
          </tr>
          ${email
          ? `<tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">
              <a href="mailto:${escapeHtml(email)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(email)}</a>
            </td>
          </tr>`
          : ""}
          ${nationality
      ? `<tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Nationality</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(nationality)}</td>
          </tr>`
      : ""
    }
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(phone)}</td>
          </tr>
          ${destinations
      ? `<tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Destinations</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(destinations)}</td>
          </tr>`
      : ""
    }
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Dates</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(dateRange)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Travellers</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${escapeHtml(pax)}</td>
          </tr>
          ${safeRequirements
      ? `<tr>
            <td style="padding: 10px 0; font-weight: 600; vertical-align: top;">Requirements</td>
            <td style="padding: 10px 0;">${escapeHtml(safeRequirements).replace(/\r?\n/g, "<br/>")}</td>
          </tr>`
      : ""
    }
        </table>
      </div>

      <p style="text-align: center; font-size: 12px; color: #9ca3af; margin-top: 20px;">
        This booking was submitted via freegotours.com${page ? escapeHtml(page) : ""}
      </p>
    </div>
  `

  const textBody = [
    `New Trip Booking Request`,
    ``,
    `Name: ${name}`,
    email ? `Email: ${email}` : null,
    page ? `Page: ${page}` : null,
    nationality ? `Nationality: ${nationality}` : null,
    `Phone: ${phone}`,
    destinations ? `Destinations: ${destinations}` : null,
    `Dates: ${dateRange}`,
    `Travellers: ${pax}`,
    safeRequirements ? `Requirements: ${safeRequirements}` : null,
  ]
    .filter(Boolean)
    .join("\n")

  try {
    await mailer.sendMail({
      from: `"FreeGo Tours" <${process.env.SMTP_USER}>`,
      to: process.env.BOOKING_EMAIL || "info@freegotours.com",
      ...(email ? { replyTo: email } : {}),
      subject: `${unverified ? "[UNVERIFIED] " : ""}New Booking: ${name} — ${(destinations || "General Inquiry").slice(0, 120)}`,
      text: textBody,
      html: htmlBody,
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    const e = error as { code?: string; responseCode?: number; command?: string; message?: string }
    console.error("[booking] sendMail failed", {
      code: e.code,
      responseCode: e.responseCode,
      command: e.command,
      message: e.message,
    })
    return NextResponse.json(
      { error: "Failed to send booking email. Please try again." },
      { status: 500 },
    )
  }
}
