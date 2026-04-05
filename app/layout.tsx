import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileBottomBar } from "@/components/mobile-bottom-bar"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Saloon Merve Yılmaz | Mersin Kuaför",
  description:
    "Saloon Merve Yılmaz, Mersin’de keratin bakım, mikro kaynak, saç renklendirme ve profesyonel saç tasarımı alanında premium hizmet sunar.",
  keywords: [
    "Saloon Merve Yılmaz",
    "Mersin kuaför",
    "Mersin kadın kuaförü",
    "keratin bakım",
    "mikro kaynak",
    "saç renklendirme",
    "saç bakımı",
  ],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f0eb",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased bg-background text-foreground`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBottomBar />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}