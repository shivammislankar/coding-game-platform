import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"
import { Navigation } from "@/components/ui/navigation"
import { FloatingElements } from "@/components/ui/floating-elements"
import "./globals.css"

export const metadata: Metadata = {
  title: "CodeQuest - Learn Coding Through Play",
  description: "Interactive coding game platform for kids aged 7-14",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <AuthProvider>
          <FloatingElements />
          <div className="relative z-10">
            <Navigation />
            <main className="min-h-screen">
              <Suspense fallback={null}>{children}</Suspense>
            </main>
          </div>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
