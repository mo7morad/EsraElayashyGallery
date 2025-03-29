import { ModernDarkArtGalleryComponent } from "@/components/gallery/EsraaElAyashyGallery"
import { inter } from '@/lib/fonts'
import { Metadata } from 'next'
import Image from 'next/image';
import { useState } from 'react';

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
        url: '/images/33@January_1_2022.jpg',
        width: 1200,
        height: 630,
        alt: 'Elegant shot of tulips with nail polish',
      }
    ],
  }
}

export default function Page() {
  const [, setImgError] = useState(false);
  
  return (
    <div className={inter.className}>
      <div style={{ display: 'none' }}>
        <Image
          src="/images/main.jpg"
          alt="Esra ElAyashy - Artist & Photographer"
          width={1200}
          height={630}
          priority
          onError={() => setImgError(true)}
        />
      </div>
      <ModernDarkArtGalleryComponent />
    </div>
  );
}