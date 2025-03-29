'use client'

import { ModernDarkArtGalleryComponent } from "@/components/gallery/EsraaElAyashyGallery"
import { inter } from '@/lib/fonts'
import Image from 'next/image';
import { useState } from 'react';

// Client components can't export metadata, so it's handled in layout.tsx or opengraph-image.js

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
          onError={() => setImgError(true)}
        />
      </div>
      <ModernDarkArtGalleryComponent />
    </div>
  );
}