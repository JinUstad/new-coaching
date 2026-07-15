import { MetadataRoute } from 'next'
import { courses } from '@/lib/courses-data'
import { getAllBlogs } from '@/lib/blog-service'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.devfordevs.in'

  // Define static routes
  const routes: MetadataRoute.Sitemap = [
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
  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Fetch dynamic blog routes from Supabase
  let blogRoutes: MetadataRoute.Sitemap = []
  try {
    const blogs = await getAllBlogs()
    blogRoutes = blogs.filter(b => b.status === 'published').map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.published_at ? new Date(blog.published_at) : (blog.created_at ? new Date(blog.created_at) : new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  } catch (error) {
    console.error('Error fetching blogs for sitemap:', error)
  }

  return [...routes, ...courseRoutes, ...blogRoutes]
}
