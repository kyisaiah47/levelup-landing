import type { Metadata } from "next"
import { Cinzel, Inter } from "next/font/google"
import "./globals.css"

const cinzel = Cinzel({ 
  subsets: ["latin"],
  variable: "--font-cinzel"
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

export const metadata: Metadata = {
  title: "Level Up - XP Your Life",
  description: "Transform your daily habits into epic RPG adventures. Build streaks, unlock rewards, and become legendary!",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${inter.variable} font-cinzel`}>{children}</body>
    </html>
  )
}