/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add security headers for SEO benefit
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          }
        ],
      },
    ];
  },
  // Improve metadata for social sharing
  images: {
    domains: ['esraelayashy.me'],
    formats: ['image/avif', 'image/webp'],
  },
  // Create web app manifest for SEO
  experimental: {
    // Enable modern image formats for performance
    optimizeImages: true,
  }
};

export default nextConfig;
