import type { MetadataRoute } from 'next'
import { getAllBlogs } from '@/lib/blog-service'
import { CASE_STUDIES_DATA } from '@/lib/case-studies-data'
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'
import { ALL_SERVICES_AND_FIXES } from '@/lib/services-data'
import { courses } from '@/lib/courses-data'

const BASE_URL = 'https://www.devfordevs.in'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/courses`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.95 },
    { url: `${BASE_URL}/portfolio`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/case-studies`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/agency-partner`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ]

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${BASE_URL}/courses/${course.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const serviceRoutes: MetadataRoute.Sitemap = ALL_SERVICES_AND_FIXES.map((svc) => ({
    url: `${BASE_URL}/services/${svc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const portfolioRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map((p) => ({
    url: `${BASE_URL}/portfolio/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES_DATA.map((cs) => ({
    url: `${BASE_URL}/case-studies/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  let blogRoutes: MetadataRoute.Sitemap = []
  try {
    const blogs = await getAllBlogs()
    blogRoutes = blogs.map((blog) => ({
      url: `${BASE_URL}/blog/${blog.slug}`,
      lastModified: blog.published_at
        ? new Date(blog.published_at)
        : blog.created_at
        ? new Date(blog.created_at)
        : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    }))
  } catch {
    // sitemap must not crash if DB is unavailable
  }

  return [...staticRoutes, ...courseRoutes, ...serviceRoutes, ...portfolioRoutes, ...caseStudyRoutes, ...blogRoutes]
}
