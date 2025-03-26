import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./providers/theme-provider"
import { DotCursor } from "@/components/ui/cursor"
import { BackgroundParticles } from "@/components/ui/BackgroundParticles"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Esra Elayashy",
  description: "Esra Elayshy's Gallery",
  icons: {
    icon: [
      { url: './esraa-favicon.svg', type: 'image/svg+xml' }
    ]
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="./esraa-favicon.svg" type="image/svg+xml" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BackgroundParticles />
          <DotCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}