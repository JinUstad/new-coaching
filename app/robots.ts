import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/dashboard-admin/', '/dashboard-admin-panel/'],
      },
    ],
    sitemap: 'https://www.devfordevs.in/sitemap.xml',
    host: 'https://www.devfordevs.in',
  }
}
