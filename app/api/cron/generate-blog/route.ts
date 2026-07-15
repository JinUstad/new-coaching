import { NextResponse } from 'next/server'
import { generateSeoBlog } from '@/lib/gemini'
import { createBlog, checkDuplicateSlug } from '@/lib/blog-service'
import { Blog } from '@/types/blog'

export const dynamic = 'force-dynamic'

const techTopics = [
  "Advanced Server Components in Next.js",
  "Optimizing PostgreSQL Performance in Node.js",
  "Modern State Management in React",
  "Building Scalable Microservices with Node.js",
  "Mastering Tailwind CSS for Enterprise Applications",
  "The Future of AI in Software Engineering",
  "Securing REST APIs in Express.js",
  "Effective CI/CD Pipelines for MERN Stack",
  "Designing High-Converting UI UX for SaaS",
  "Advanced TypeScript Patterns for Backend Developers",
]

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const randomTopic = techTopics[Math.floor(Math.random() * techTopics.length)]
    console.log(`[CRON] Starting blog generation for topic: ${randomTopic}`)

    const rawBlogData = await generateSeoBlog(randomTopic)

    if (!rawBlogData || !rawBlogData.title || !rawBlogData.content) {
      throw new Error('Invalid response structure from Gemini API')
    }

    let finalSlug = rawBlogData.slug
      ? rawBlogData.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      : rawBlogData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

    const isDuplicate = await checkDuplicateSlug(finalSlug)
    if (isDuplicate) {
      finalSlug = `${finalSlug}-${Date.now()}`
    }

    const blogToInsert: Blog = {
      title: rawBlogData.title,
      slug: finalSlug,
      excerpt: rawBlogData.excerpt || 'Read this comprehensive technical guide on DevForDevs.',
      category: rawBlogData.category || 'Development',
      content: rawBlogData.content,
      meta_title: rawBlogData.meta_title || rawBlogData.title.substring(0, 60),
      meta_description: rawBlogData.meta_description || rawBlogData.excerpt?.substring(0, 155) || '',
      keywords: Array.isArray(rawBlogData.keywords) ? rawBlogData.keywords : [],
      tags: Array.isArray(rawBlogData.tags) ? rawBlogData.tags : [rawBlogData.category || 'Development'],
      featured_image: rawBlogData.featured_image || '/images/blogs/default-tech.jpg',
      reading_time: typeof rawBlogData.reading_time === 'number' ? rawBlogData.reading_time : 5,
      status: 'published',
      featured: false,
      author: rawBlogData.author || 'DevForDevs',
      published_at: new Date().toISOString(),
    }

    const savedBlog = await createBlog(blogToInsert)

    return NextResponse.json({
      success: true,
      message: 'Blog successfully generated and published.',
      data: savedBlog
    }, { status: 200 })

  } catch (error: any) {
    console.error('Cron Blog Generation Failed:', error)
    return NextResponse.json({
      success: false,
      error: error.message || 'Internal Server Error'
    }, { status: 500 })
  }
}
