import type { Metadata } from "next"
import localFont from "next/font/local"
import { NextIntlClientProvider } from "next-intl"
import "./globals.css"

const argentCF = localFont({
  src: [
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-thinitalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-lightitalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-regularitalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-demibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-demibolditalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-bolditalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-extrabold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-extrabolditalic.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../../public/fonts/argent-cf/Fontspring-DEMO-argentcf-super.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-argent-cf",
  display: "swap",
})

const mcqueen = localFont({
  src: [
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/mcqueen/McQueenDisplayTrial-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-mcqueen",
  display: "swap",
})

export const metadata: Metadata = {
  title: "FREEGO TOURS | Tours and Trips in Aswan and Luxor, Egypt",
  description:
    "Discover ancient wonders with FREEGO TOURS. We offer unforgettable tours, trips, and travel experiences in Aswan and Luxor, Egypt. Explore temples, Nile cruises, and hidden gems.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${argentCF.variable} ${mcqueen.variable} antialiased`}>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
