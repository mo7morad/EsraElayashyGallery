/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // Image optimization settings
  images: {
    formats: ['image/avif', 'image/webp'], // Enable AVIF and WebP
    deviceSizes: [320, 480, 640, 768, 1024, 1200], // Optimized sizes focusing on mobile
    imageSizes: [16, 32, 64, 96, 128, 256], // Reduced number of sizes
    domains: ['esraelayashy.me'], // Allow optimization for images from this domain
    minimumCacheTTL: 86400, // Cache for 1 day
    dangerouslyAllowSVG: false, // Disallow SVG optimization
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    unoptimized: false, // Ensure images are optimized by Next.js
  },
  
  // Add efficient caching with HTTP headers
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=31536000' // Use stale-while-revalidate
          }
        ]
      },
      {
        source: '/clips/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/thumbnails/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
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
        ]
      },
      {
        source: '/_next/static/media/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ]
  },

  // Enable compression for better performance
  compress: true,
  
  // Optimize builds for production
  swcMinify: true,
  
  // Reduce server load in production
  poweredByHeader: false,
  
  // Add support for video thumbnails through webpack configuration
  webpack(config) {
    // Continue using existing webpack config
    return config;
  },

  optimizeFonts: true,
}

module.exports = nextConfig
