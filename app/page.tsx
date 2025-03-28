import { ModernDarkArtGalleryComponent } from "@/components/gallery/EsraaElAyashyGallery"
import { inter } from '@/lib/fonts'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Esra ElAyashy",
  description: "Immerse yourself in Esra Elayashy's stunning gallery, featuring a mesmerizing collection of art, photography, and paintings. Discover a world of creativity through captivating and expressive masterpieces.",
  alternates: {
    canonical: 'https://esraelayashy.me',
  },
  openGraph: {
    title: "Esra Elayashy Gallery | Art & Photography",
    description: "Immerse yourself in Esra Elayashy's stunning gallery, featuring a mesmerizing collection of art, photography, and paintings. Discover a world of creativity through captivating and expressive masterpieces.",
    images: [
      {
        url: '/images/1@January_28_2015.JPG',
        width: 1200,
        height: 630,
        alt: 'Sunset view over the Nile River by Esra Elayashy',
      }
    ],
  }
}

export default function Page() {
  return (
    <div className={inter.className}>
      <ModernDarkArtGalleryComponent />
    </div>
  )
}