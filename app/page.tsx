import { ModernDarkArtGalleryComponent } from "@/components/gallery/EsraaElAyashyGallery"
import { inter } from '@/lib/fonts'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Esra Elayashy | Artistic Gallery of Egyptian Culture",
  description: "Experience the visual artistry of Esra Elayashy through a stunning collection of Egyptian landscapes, ancient artifacts, and cultural expressions.",
  alternates: {
    canonical: 'https://esraelayashy.me',
  },
  openGraph: {
    title: "Esra Elayashy Gallery | Egyptian Art & Photography",
    description: "Experience the visual artistry of Esra Elayashy through a stunning collection of Egyptian landscapes and cultural expressions.",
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