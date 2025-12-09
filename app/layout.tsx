import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "NOMINAI — La nómina inteligente",
  description:
    "Automatiza cálculos de nómina, genera recibos profesionales y simula escenarios con inteligencia artificial. La solución moderna para PYMEs y contadores.",
  keywords: ["nómina", "payroll", "automatización", "IA", "PYMEs", "contadores", "recursos humanos"],
  openGraph: {
    title: "NOMINAI — La nómina inteligente",
    description: "Automatiza cálculos, genera recibos y simula escenarios con IA.",
    type: "website",
  },
  icons: {
    icon: '/LOGO.png',
  },

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
