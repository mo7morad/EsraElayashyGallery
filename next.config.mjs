/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add security headers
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
  // Image optimization settings
  images: {
    domains: ['esraelayashy.me'],
    formats: ['image/avif', 'image/webp'],
  }
  // Removed deprecated experimental.optimizeImages option
};

export default nextConfig;
