import { MetadataRoute } from 'next'
import { courses } from '@/lib/courses-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.devfordevs.in'

  // Define static routes
  const routes = [
    '',
    '/about',
    '/services',
    '/courses',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.9,
  }))

  // Map dynamic course routes
  const courseRoutes = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...routes, ...courseRoutes]
}
