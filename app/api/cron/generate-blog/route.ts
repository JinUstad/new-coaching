import { NextResponse } from 'next/server'
import { generateSeoBlog } from '@/lib/gemini'
import { generateBlogCoverImage } from '@/lib/ai-image'
import {
  createBlog,
  checkDuplicateSlug,
  getLastPublishedBlogDate,
  getAllBlogTitles,
  getRealBlogCount,
} from '@/lib/blog-service'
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
    title: `${topic}: Complete Developer Guide 2026`,
    slug,
    excerpt: `Learn everything about ${topic} in this detailed guide by DevForDevs. From fundamentals to advanced enterprise strategies.`,
    category: 'Web Development',
    content: `## Introduction\n\nThis is a highly optimized professional article about **${topic}**. DevForDevs ensures quality content for developers globally.\n\n## Table of Contents\n\n1. Introduction\n2. Why It Matters\n3. Best Practices\n\n## Why ${topic} Matters in 2026\n\nStaying up to date with ${topic} is critical for modern developers. Whether you are building enterprise applications or personal projects, understanding the core concepts gives you a significant advantage.\n\n## Getting Started\n\nTo get started with ${topic}, you need a solid foundation in web development fundamentals. DevForDevs offers comprehensive [MERN Stack Course](/courses) and [React Course](/courses) programs that cover these essentials.\n\n## Best Practices\n\n- Always follow industry standards\n- Write clean, maintainable code\n- Test thoroughly before deployment\n- Keep security as a top priority\n- Document your work properly\n\n## Frequently Asked Questions\n\n**What are the prerequisites?**\nYou should know JavaScript and basic web development principles.\n\n## Summary\n\nMastering ${topic} takes consistent effort and practice. \n\n## Ready to Build Your Next Project?\n\nVisit our [Website Development Services](/services) page to learn how DevForDevs can help accelerate your projects, or [Contact DevForDevs](/contact) to discuss your requirements.`,
    meta_title: `${topic} Guide 2026 | DevForDevs`.substring(0, 60),
    meta_description: `Complete guide to ${topic} for developers in 2026. Best practices, tips, and expert advice by DevForDevs.`.substring(0, 155),
    keywords: [topic.toLowerCase(), 'web development', 'devfordevs', '2026 guide', 'tutorial'],
    tags: ['Web Development', 'Guide', '2026'],
    faq: [
      { question: `What is ${topic}?`, answer: `${topic} is a key area in modern software development that helps developers build better applications.` },
      { question: `Why should I learn ${topic}?`, answer: `Learning ${topic} improves your skills and makes you more competitive in the job market.` },
      { question: `Where can I learn ${topic}?`, answer: `DevForDevs offers professional training courses covering ${topic} and related technologies.` },
    ],
    featured_image: `https://placehold.co/1200x630/1a1a2e/ffffff?text=${encodeURIComponent(topic.substring(0, 40))}`,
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

async function insertDummyBlogs() {
  const selectedTopics = TOPICS.slice(0, 6)
  for (const topic of selectedTopics) {
    const slug = buildSlug(topic)
    const isDuplicate = await checkDuplicateSlug(slug)
    if (!isDuplicate) {
      await createBlog(createDummyBlog(topic, slug))
    }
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
    // 1. Auth
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. Enforce 3-day constraint
    const lastPublishedDate = await getLastPublishedBlogDate()
    if (lastPublishedDate) {
      const now = new Date()
      const diffTime = Math.abs(now.getTime() - lastPublishedDate.getTime())
      const diffDays = diffTime / (1000 * 60 * 60 * 24)
      
      // Allow slight time variations (e.g., 2.8 days instead of strictly 3.0) 
      // in case the cron job runs a bit early relative to the exact last publication time
      if (diffDays < 2.8) {
        console.log(`[CRON] Last blog was published ${diffDays.toFixed(1)} days ago. Skipping generation.`)
        return NextResponse.json({ success: true, message: 'No blog needed today' }, { status: 200 })
      }
    }

    // 3. Fetch existing titles to avoid duplicates
    const existingBlogs = await getAllBlogTitles()
    const existingTitles = existingBlogs.map(b => b.title.toLowerCase())
    const existingSlugs = existingBlogs.map(b => b.slug)

    // 4. Pick a strictly unique topic
    let finalTopic = ''
    let finalSlug = ''
    
    // Shuffle topics
    const shuffledTopics = [...TOPICS].sort(() => Math.random() - 0.5)

    for (const topic of shuffledTopics) {
      const candidateSlug = buildSlug(topic)
      if (!existingTitles.includes(topic.toLowerCase()) && !existingSlugs.includes(candidateSlug)) {
        // Double check in DB directly just to be safe
        const isDuplicate = await checkDuplicateSlug(candidateSlug)
        if (!isDuplicate) {
          finalTopic = topic
          finalSlug = candidateSlug
          break
        }
      }
    }

    // If all hardcoded topics are exhausted, append timestamp to force uniqueness
    if (!finalTopic) {
      finalTopic = shuffledTopics[0]
      finalSlug = `${buildSlug(finalTopic)}-${Date.now()}`
    }

    console.log(`[CRON] 🚀 Topic selected: "${finalTopic}"`)

    // 5. Generate AI Blog
    const rawBlogData = await generateSeoBlog(finalTopic, existingBlogs.map(b => b.title))

    if (rawBlogData && rawBlogData.title && rawBlogData.content) {
      // ✅ Gemini succeeded — delete any old dummy blogs first
      await replaceDummyBlogs()

      const geminiSlug = rawBlogData.slug ? buildSlug(rawBlogData.slug) : finalSlug
      const slugIsDuplicate = geminiSlug !== finalSlug && (await checkDuplicateSlug(geminiSlug))
      finalSlug = slugIsDuplicate ? finalSlug : geminiSlug

      // Ensure AI cover image exists
      let coverImage = rawBlogData.featured_image
      if (!coverImage || !coverImage.startsWith('http') || coverImage.includes('placehold.co')) {
        try {
          coverImage = await generateBlogCoverImage({
            prompt: String(rawBlogData.image_prompt || ''),
            title: String(rawBlogData.title || finalTopic),
            category: String(rawBlogData.category || 'Web Development'),
            slug: finalSlug,
          })
        } catch (imgErr: any) {
          console.warn('[CRON] Image generation error:', imgErr.message)
          coverImage = `https://image.pollinations.ai/prompt/${encodeURIComponent(finalTopic)}?width=1200&height=630&model=flux&nologo=true`
        }
      }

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
        featured_image: String(coverImage),
        image_prompt: String(rawBlogData.image_prompt || ''),
        reading_time: typeof rawBlogData.reading_time === 'number' ? rawBlogData.reading_time : 12,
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

    // 6. Gemini failed entirely — Quota handling
    console.warn('[CRON] ⚠️  All Gemini models failed.')
    
    // Check if database has any real blogs. If not, insert 6 professional dummy blogs.
    const realCount = await getRealBlogCount()
    if (realCount === 0) {
      console.log('[CRON] Database has no real blogs. Inserting 6 professional dummy blogs.')
      await insertDummyBlogs()
      return NextResponse.json({
        success: true,
        source: 'dummy',
        note: 'Gemini unavailable — 6 dummy blogs inserted to populate site.',
      })
    }

    return NextResponse.json(
      { success: false, error: 'Gemini unavailable. Existing blogs kept visible.' },
      { status: 500 }
    )

  } catch (error: any) {
    console.error('[CRON] ❌ Fatal error:', error.message)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}
