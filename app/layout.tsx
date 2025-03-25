import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./providers/theme-provider"
import { DotCursor } from "@/components/ui/cursor"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Esra Elayashy Gallery",
  description: "A showcase of my Gallery",
  icons: {
    icon: [
      { url: '/esraa-favicon.svg', type: 'image/svg+xml' },
      { url: '/esraa-favicon.ico', sizes: '32x32' }
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }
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
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <DotCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
