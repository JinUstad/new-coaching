/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  compress: true,
  poweredByHeader: false,
  serverExternalPackages: ['@react-pdf/renderer'],
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@base-ui/react',
    ],
  },
  async headers() {
    const privateHeaders = [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
    ]
    return [
      // Certificate verification records contain personal data.
      { source: '/internship-verifications/:path*', headers: privateHeaders },
      { source: '/dashboard-admin/:path*', headers: privateHeaders },
      { source: '/dashboard-admin', headers: privateHeaders },
    ]
  },
}

export default nextConfig
