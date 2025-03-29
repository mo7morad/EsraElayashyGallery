import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Noto_Naskh_Arabic } from "next/font/google" // Add proper import for Arabic font
import "./globals.css"
import { ThemeProvider } from "./providers/theme-provider"
import { DotCursor } from "@/components/ui/cursor"
import { BackgroundParticles } from "@/components/ui/BackgroundParticles"

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'Arial', 'sans-serif']
})

// Define Arabic font using Next.js font system
const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-arabic',
})

export const metadata: Metadata = {
  title: "Esra Elayashy | Egyptian Artist & Photographer",
  description: "Immerse yourself in Esra Elayashy's stunning gallery, featuring a mesmerizing collection of art, photography, and paintings. Discover a world of creativity through captivating and expressive masterpieces.",
  keywords: ["Esra Elayashy", "Egyptian artist", "photography", "Giza pyramids", "Egyptian art", "Egyptian culture", "Arabic art"],
  metadataBase: new URL('https://esraelayashy.me'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://esraelayashy.me',
    title: 'Esra Elayashy | Egyptian Artist & Photographer',
    description: 'Immerse yourself in Esra Elayashy\'s stunning gallery, featuring a mesmerizing collection of art, photography, and paintings. Discover a world of creativity through captivating and expressive masterpieces.',
    siteName: 'Esra Elayashy Gallery',
    images: [
      {
        url: '/images/main.jpg',
        width: 1200,
        height: 630,
        alt: 'Esra Elayashy - Artist & Photographer',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Esra Elayashy | Egyptian Artist & Photographer',
    description: 'Immerse yourself in Esra Elayashy\'s stunning gallery, featuring a mesmerizing collection of art, photography, and paintings. Discover a world of creativity through captivating and expressive masterpieces.',
    images: ['/images/main.jpg'],
    creator: '@esraa_elayashy',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/esraa-favicon.svg', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      { 
        rel: 'mask-icon',
        url: '/favicon/safari-pinned-tab.svg',
        color: '#8A2BE2'
      }
    ]
  },
  manifest: '/favicon/site.webmanifest',
  verification: {
    google: 'vXqyz8bPbsQjIuDyK0GvYrln0HzcDYEltLR8ag0jKy4',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${notoNaskhArabic.variable}`}>
      <head>
        <meta name="author" content="Esra Elayashy" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#121212" />
        <meta name="color-scheme" content="dark" />
        {/* Add image rendering hint for higher quality */}
        <meta name="image-rendering" content="high-quality" />
        
        {/* Add preconnect for performance optimization */}
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Preload critical images */}
        <link
          rel="preload"
          href="/images/main.jpg"
          as="image"
          fetchPriority="high"
          type="image/jpeg"
        />
        
        {/* Remove problematic font preload that used string event handlers */}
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
          {/* JSON-LD structured data for artist */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                "name": "Esra Elayashy",
                "url": "https://esraelayashy.me",
                "image": "https://esraelayashy.me/images/main.jpg",
                "logo": "https://esraelayashy.me/images/favicon.ico",
                "sameAs": [
                  "https://www.instagram.com/esraa_elayashy/"
                ],
                "jobTitle": "Artist & Photographer",
                "nationality": "Egyptian",
                "description": "Gifted Egyptian artist and photographer with captivating artworks."
              })
            }}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
