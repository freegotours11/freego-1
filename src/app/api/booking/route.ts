import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      name,
      email,
      nationality,
      code,
      mobile,
      destinations,
      from,
      to,
      adults,
      children,
      infants,
      requirements,
    } = body

    // Validate required fields
    if (!name || !email || !from) {
      return NextResponse.json(
        { error: "Name, email, and start date are required." },
        { status: 400 },
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 },
      )
    }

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
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">
                <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a>
              </td>
            </tr>
            ${
              nationality
                ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Nationality</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${nationality}</td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${phone}</td>
            </tr>
            ${
              destinations
                ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Destinations</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${destinations}</td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Dates</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${dateRange}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; vertical-align: top;">Travellers</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${pax}</td>
            </tr>
            ${
              requirements
                ? `<tr>
              <td style="padding: 10px 0; font-weight: 600; vertical-align: top;">Requirements</td>
              <td style="padding: 10px 0;">${requirements.replace(/\n/g, "<br/>")}</td>
            </tr>`
                : ""
            }
          </table>
        </div>

        <p style="text-align: center; font-size: 12px; color: #9ca3af; margin-top: 20px;">
          This booking was submitted via freegotours.com
        </p>
      </div>
    `

    const textBody = [
      `New Trip Booking Request`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      nationality ? `Nationality: ${nationality}` : null,
      `Phone: ${phone}`,
      destinations ? `Destinations: ${destinations}` : null,
      `Dates: ${dateRange}`,
      `Travellers: ${pax}`,
      requirements ? `Requirements: ${requirements}` : null,
    ]
      .filter(Boolean)
      .join("\n")

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const bookingEmail = process.env.BOOKING_EMAIL || "info@freegotours.com"

    await transporter.sendMail({
      from: `"FreeGo Tours" <${process.env.SMTP_USER}>`,
      to: bookingEmail,
      replyTo: email,
      subject: `New Booking: ${name} — ${destinations || "General Inquiry"}`,
      text: textBody,
      html: htmlBody,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Booking email error:", error)
    return NextResponse.json(
      { error: "Failed to send booking email. Please try again." },
      { status: 500 },
    )
  }
}
