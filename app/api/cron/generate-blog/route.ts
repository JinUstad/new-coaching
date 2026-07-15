import { NextResponse } from 'next/server'
import { generateSeoBlog } from '@/lib/gemini'
import { createBlog, checkDuplicateSlug } from '@/lib/blog-service'
import { Blog } from '@/types/blog'

export const dynamic = 'force-dynamic'
export const maxDuration = 60 // seconds — required for long Gemini calls on Vercel

const TOPICS = [
  'Advanced Server Components in Next.js 15',
  'Optimizing PostgreSQL Performance for Node.js Applications',
  'Modern React State Management in 2026',
  'Building Scalable Microservices with Node.js',
  'Mastering Tailwind CSS for Enterprise Applications',
  'The Future of AI in Software Engineering',
  'Securing REST APIs in Express.js',
  'Effective CI/CD Pipelines for MERN Stack',
  'Designing High-Converting UI UX for SaaS Products',
  'Advanced TypeScript Patterns for Backend Developers',
  'School ERP Software: A Complete Guide for Institutions',
  'SEO Strategies for Web Developers in 2026',
  'Digital Marketing for Software Companies',
  'Building Mobile Apps with React Native in 2026',
  'Next.js 15 App Router: Complete Production Guide',
  'JavaScript ES2026 Features Every Developer Must Know',
  'MERN Stack Full Course Roadmap for Beginners',
  'AI-Powered Web Applications with Gemini API',
  'Business Website Best Practices for 2026',
  'TypeScript Strict Mode: Complete Developer Guide',
]

function buildSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 80)
}

export async function GET(request: Request) {
  try {
    // ── Auth check ──────────────────────────────────────────────────
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // ── Pick a unique topic ─────────────────────────────────────────
    const shuffled = [...TOPICS].sort(() => Math.random() - 0.5)
    let rawBlogData: any = null
    let finalSlug = ''
    let usedTopic = ''

    for (const topic of shuffled) {
      const candidateSlug = buildSlug(topic)
      const isDuplicate = await checkDuplicateSlug(candidateSlug)
      if (!isDuplicate) {
        usedTopic = topic
        finalSlug = candidateSlug
        break
      }
    }

    if (!usedTopic) {
      // All topics exhausted — append timestamp to last one
      usedTopic = shuffled[0]
      finalSlug = `${buildSlug(usedTopic)}-${Date.now()}`
    }

    console.log(`[CRON] Generating blog for topic: "${usedTopic}"`)

    // ── Generate content via Gemini ─────────────────────────────────
    rawBlogData = await generateSeoBlog(usedTopic)

    if (!rawBlogData?.title || !rawBlogData?.content) {
      throw new Error('Invalid response structure from Gemini API')
    }

    // Use Gemini's slug if it's not a duplicate, otherwise keep our pre-checked one
    const geminiSlug = rawBlogData.slug ? buildSlug(rawBlogData.slug) : finalSlug
    const slugIsDuplicate = geminiSlug !== finalSlug && (await checkDuplicateSlug(geminiSlug))
    finalSlug = slugIsDuplicate ? finalSlug : geminiSlug

    // ── Build blog record ───────────────────────────────────────────
    const now = new Date().toISOString()

    const blogToInsert: Blog = {
      title: String(rawBlogData.title).substring(0, 200),
      slug: finalSlug,
      excerpt: String(rawBlogData.excerpt || '').substring(0, 300) || 'Read this comprehensive guide on DevForDevs.',
      category: String(rawBlogData.category || 'Web Development'),
      content: String(rawBlogData.content || ''),
      meta_title: String(rawBlogData.meta_title || rawBlogData.title).substring(0, 60),
      meta_description: String(rawBlogData.meta_description || rawBlogData.excerpt || '').substring(0, 155),
      keywords: Array.isArray(rawBlogData.keywords) ? rawBlogData.keywords.slice(0, 10) : [],
      tags: Array.isArray(rawBlogData.tags) ? rawBlogData.tags.slice(0, 8) : [],
      faq: Array.isArray(rawBlogData.faq) ? rawBlogData.faq.slice(0, 5) : [],
      featured_image: String(rawBlogData.featured_image || `/images/blogs/${finalSlug}.jpg`),
      image_prompt: String(rawBlogData.image_prompt || ''),
      reading_time: typeof rawBlogData.reading_time === 'number' ? rawBlogData.reading_time : 8,
      author: 'DevForDevs',
      status: 'published',
      featured: false,
      internal_links: Array.isArray(rawBlogData.internal_links) ? rawBlogData.internal_links : [],
      published_at: now,
    }

    const savedBlog = await createBlog(blogToInsert)

    console.log(`[CRON] Blog published: "${savedBlog?.title}" (${finalSlug})`)

    return NextResponse.json(
      { success: true, message: 'Blog generated and published.', slug: finalSlug, title: savedBlog?.title },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('[CRON] Blog generation failed:', error.message)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}
