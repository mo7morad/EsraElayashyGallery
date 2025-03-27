import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Esra ElAyashy | Artist Profile",
  description: "Learn about Esra ElAyashy, a talented artist and photographer whose work captures the rich cultural heritage and natural beauty of Egypt through a unique perspective.",
  openGraph: {
    title: "About Esra ElAyashy | Artist Profile",
    description: "Learn about Esra ElAyashy, a talented artist and photographer whose work captures the rich cultural heritage and natural beauty of Egypt.",
    images: [
      {
        url: '/images/esra-profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Esra ElAyashy',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "About Esra ElAyashy | Artist Profile",
    description: "Learn about Esra ElAyashy, a talented artist and photographer from Egypt.",
    images: ['/images/esra-profile.jpg'],
  }
}
