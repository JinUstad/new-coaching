import { NextResponse } from 'next/server'
import { generateSeoBlog } from '@/lib/gemini'
import { createBlog, checkDuplicateSlug } from '@/lib/blog-service'
import { supabaseAdmin } from '@/lib/supabase'
import { Blog } from '@/types/blog'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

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

// ── Dummy blog generator (used when ALL Gemini models fail) ──────────────────

function createDummyBlog(topic: string, slug: string): Blog {
  const now = new Date().toISOString()
  return {
    title: `${topic}: A Comprehensive Guide for 2026`,
    slug,
    excerpt: `Learn everything about ${topic} in this detailed guide by DevForDevs. From fundamentals to advanced strategies.`,
    category: 'Web Development',
    content: `## Introduction\n\nThis is a placeholder article about **${topic}** generated while our AI system was temporarily unavailable. It will be automatically replaced with a full AI-generated article once the system recovers.\n\n## Why ${topic} Matters in 2026\n\nStaying up to date with ${topic} is critical for modern developers. Whether you are building enterprise applications or personal projects, understanding the core concepts gives you a significant advantage.\n\n## Getting Started\n\nTo get started with ${topic}, you need a solid foundation in web development fundamentals. DevForDevs offers comprehensive [MERN Stack Course] and [React Course] programs that cover these essentials.\n\n## Best Practices\n\n- Always follow industry standards\n- Write clean, maintainable code\n- Test thoroughly before deployment\n- Keep security as a top priority\n- Document your work properly\n\n## Conclusion\n\nMastering ${topic} takes consistent effort and practice. Visit our [Website Development Services] page to learn how DevForDevs can help accelerate your projects, or [Contact DevForDevs] to discuss your requirements.\n\n## Ready to Get Started?\n\nExplore our [IT Training Institute] courses or reach out to us for professional [Website Development Services]. We are here to help you build something amazing.`,
    meta_title: `${topic} Guide 2026 | DevForDevs`.substring(0, 60),
    meta_description: `Complete guide to ${topic} for developers in 2026. Best practices, tips, and expert advice by DevForDevs.`.substring(0, 155),
    keywords: [topic.toLowerCase(), 'web development', 'devfordevs', '2026 guide'],
    tags: ['Web Development', 'Guide', '2026'],
    faq: [
      { question: `What is ${topic}?`, answer: `${topic} is a key area in modern software development that helps developers build better applications.` },
      { question: `Why should I learn ${topic}?`, answer: `Learning ${topic} improves your skills and makes you more competitive in the job market.` },
      { question: `Where can I learn ${topic}?`, answer: `DevForDevs offers professional training courses covering ${topic} and related technologies.` },
    ],
    featured_image: `/images/blogs/${slug}.jpg`,
    image_prompt: `Professional technology blog header image representing ${topic}, modern flat design, blue and purple gradient, clean and minimal`,
    reading_time: 5,
    author: 'DevForDevs',
    status: 'published',
    featured: false,
    source: 'dummy',
    internal_links: [
      { text: 'Website Development Services', href: '/services' },
      { text: 'Contact DevForDevs', href: '/contact' },
    ],
    published_at: now,
  }
}

// ── Delete dummy blogs & replace with real AI blog ───────────────────────────

async function replaceDummyBlogs(): Promise<number> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .delete()
    .eq('source', 'dummy')
    .select('id')

  if (error) {
    console.warn('[CRON] Could not delete dummy blogs:', error.message)
    return 0
  }
  const count = data?.length ?? 0
  if (count > 0) console.log(`[CRON] 🗑️  Deleted ${count} dummy blog(s)`)
  return count
}

// ── Main handler ─────────────────────────────────────────────────────────────

export async function GET(request: Request) {
  try {
    // Auth
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Pick a unique topic
    const shuffled = [...TOPICS].sort(() => Math.random() - 0.5)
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
      usedTopic = shuffled[0]
      finalSlug = `${buildSlug(usedTopic)}-${Date.now()}`
    }

    console.log(`[CRON] 🚀 Topic: "${usedTopic}"`)

    // ── Try Gemini ────────────────────────────────────────────────────
    const rawBlogData = await generateSeoBlog(usedTopic)

    if (rawBlogData && rawBlogData.title && rawBlogData.content) {
      // ✅ Gemini succeeded — delete any old dummy blogs first
      await replaceDummyBlogs()

      const geminiSlug = rawBlogData.slug ? buildSlug(rawBlogData.slug) : finalSlug
      const slugIsDuplicate = geminiSlug !== finalSlug && (await checkDuplicateSlug(geminiSlug))
      finalSlug = slugIsDuplicate ? finalSlug : geminiSlug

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
        source: 'ai',
        internal_links: Array.isArray(rawBlogData.internal_links) ? rawBlogData.internal_links : [],
        published_at: now,
      }

      const saved = await createBlog(blogToInsert)
      console.log(`[CRON] ✅ AI blog published: "${saved?.title}" (${finalSlug})`)

      return NextResponse.json({
        success: true,
        source: 'ai',
        slug: finalSlug,
        title: saved?.title,
      })
    }

    // ── Gemini failed entirely — insert dummy blog ──────────────────
    console.warn('[CRON] ⚠️  All Gemini models failed. Inserting dummy blog.')

    const dummy = createDummyBlog(usedTopic, finalSlug)
    const savedDummy = await createBlog(dummy)

    console.log(`[CRON] 📝 Dummy blog published: "${savedDummy?.title}" (${finalSlug})`)

    return NextResponse.json({
      success: true,
      source: 'dummy',
      slug: finalSlug,
      title: savedDummy?.title,
      note: 'Gemini unavailable — dummy blog inserted. Will be replaced on next successful run.',
    })

  } catch (error: any) {
    console.error('[CRON] ❌ Fatal error:', error.message)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}
