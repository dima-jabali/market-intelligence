import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Lidl Intelligence Hub - Supply Chain Platform",
  description: "Unified intelligence platform for sourcing decisions and market analysis",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#ffffff",
  userScalable: "no",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">{children}</body>
    </html>
  )
}
