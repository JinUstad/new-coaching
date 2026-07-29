import type { MetadataRoute } from 'next'
import { getAllBlogs } from '@/lib/blog-service'
import { CASE_STUDIES_DATA } from '@/lib/case-studies-data'
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'

const BASE_URL = 'https://www.devfordevs.in'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/portfolio`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/case-studies`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/courses`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.7 },
  ]

  const portfolioRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map((p) => ({
    url: `${BASE_URL}/portfolio/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES_DATA.map((cs) => ({
    url: `${BASE_URL}/case-studies/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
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
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  } catch {
    // sitemap must not crash if DB is unavailable
  }

  return [...staticRoutes, ...portfolioRoutes, ...caseStudyRoutes, ...blogRoutes]
}
