/**
 * Gemini AI Blog Generator — Dynamic Model Discovery & SEO Optimized Prompt
 *
 * 1. Fetches available models from Gemini REST API
 * 2. Filters for models that support generateContent
 * 3. Tries each model until one succeeds
 * 4. Returns null if ALL models fail
 */

import { generateBlogCoverImage } from './ai-image'

const INTERNAL_LINKS = [
  { text: 'Website Development Services', href: '/services' },
  { text: 'Mobile App Development', href: '/services' },
  { text: 'School ERP Software', href: '/services' },
  { text: 'UI/UX Design Services', href: '/services' },
  { text: 'SEO Services', href: '/services' },
  { text: 'IT Training Institute', href: '/courses' },
  { text: 'MERN Stack Course', href: '/courses' },
  { text: 'React Course', href: '/courses' },
  { text: 'Backend Development Course', href: '/courses' },
  { text: 'Contact DevForDevs', href: '/contact' },
]

// ── Model discovery ──────────────────────────────────────────────────────────

interface GeminiModelInfo {
  name: string
  displayName: string
  supportedGenerationMethods: string[]
}

async function getAvailableModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`,
      { cache: 'no-store' }
    )

    if (!res.ok) {
      console.error(`[gemini] Failed to list models: ${res.status} ${res.statusText}`)
      return []
    }

    const data = await res.json()
    const models: GeminiModelInfo[] = data.models ?? []

    const contentModels = models
      .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
      .map((m) => m.name.replace('models/', ''))
      .filter((name) => !name.includes('tts') && !name.includes('image') && !name.includes('robotics'))
      .sort((a, b) => {
        // Prioritize known stable working models first
        const priorityOrder = [
          'gemini-flash-latest',
          'gemini-flash-lite-latest',
          'gemini-3.1-flash-lite',
          'gemini-3.5-flash',
          'gemini-pro-latest',
          'gemini-3.1-pro-preview'
        ]
        const idxA = priorityOrder.indexOf(a)
        const idxB = priorityOrder.indexOf(b)
        if (idxA !== -1 && idxB !== -1) return idxA - idxB
        if (idxA !== -1) return -1
        if (idxB !== -1) return 1

        const score = (name: string) => {
          if (name.includes('flash-lite')) return 0
          if (name.includes('flash')) return 1
          if (name.includes('pro')) return 2
          return 3
        }
        return score(a) - score(b)
      })

    console.log(`[gemini] Discovered ${contentModels.length} text models. Priority: ${contentModels.slice(0, 5).join(', ')}`)
    return contentModels
  } catch (err: any) {
    console.error(`[gemini] Model discovery failed: ${err.message}`)
    return ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.1-flash-lite', 'gemini-pro-latest']
  }
}

// ── Blog generation ──────────────────────────────────────────────────────────

function buildPrompt(topic: string, existingTitles: string[]): string {
  const existingStr = existingTitles.length > 0
    ? `\nDO NOT generate an article about any of these previously generated topics:\n${existingTitles.map(t => `- ${t}`).join('\n')}\n`
    : ''

  return `
You are a Senior Technical Content Writer, SEO Specialist, and Full Stack Developer at DevForDevs.
Write a production-ready, comprehensive, and highly engaging SEO blog article about: "${topic}"
${existingStr}

STRICT CONTENT REQUIREMENTS:
- **Length**: MINIMUM 1800 words. (Expand every section with deep technical details, examples, and thorough explanations).
- **Style**: Human-written tone, professional but conversational. NO keyword stuffing. NO AI-sounding jargon (e.g., avoid "revolutionary, game-changing, cutting-edge, unlocking").
- **Quality**: EEAT optimized (Experience, Expertise, Authoritativeness, Trustworthiness) and Google Helpful Content Update compliant. Give actionable, expert-level advice.

STRICT STRUCTURE REQUIREMENTS (Must use EXACT Markdown headings):
## Introduction
## Table of Contents
## Understanding the Core Concepts
[Expand into 10-15 detailed sections/subsections using ### and #### headings. Include practical examples, code snippets where applicable, and deep dives]
## Real-World Examples and Use Cases
## Best Practices for 2026
## Common Mistakes to Avoid
## Frequently Asked Questions
## Summary
## Ready to Build Your Next Project? (This is the CTA section linking to DevForDevs courses/services)

INTERNAL LINKS:
Naturally weave the following links into the paragraphs (do not just list them, integrate them seamlessly as Markdown links: [Link Text](/path)):
${INTERNAL_LINKS.map((l) => `- [${l.text}](${l.href})`).join('\n')}

RETURN ONLY valid JSON with this EXACT structure (NO extra text, NO markdown formatting around the JSON):
{
  "title": "SEO optimized H1 title (compelling, click-worthy, includes year 2026 if relevant)",
  "slug": "seo-friendly-slug-with-hyphens",
  "excerpt": "Compelling 150-160 character meta description / excerpt",
  "category": "one of: Web Development | React | Next.js | Node.js | MERN | JavaScript | TypeScript | School ERP | AI | SEO | Digital Marketing | UI/UX | Mobile Apps | Business",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "content": "FULL ARTICLE BODY here as a single Markdown string. MUST BE 1800+ words. Include TOC, H2/H3 headings, code blocks, bullet points, bold text, internal Markdown links.",
  "faq": [
    { "question": "FAQ question 1?", "answer": "Detailed answer paragraph." },
    { "question": "FAQ question 2?", "answer": "Detailed answer paragraph." },
    { "question": "FAQ question 3?", "answer": "Detailed answer paragraph." },
    { "question": "FAQ question 4?", "answer": "Detailed answer paragraph." },
    { "question": "FAQ question 5?", "answer": "Detailed answer paragraph." }
  ],
  "meta_title": "SEO meta title max 60 chars",
  "meta_description": "Compelling meta description max 155 chars",
  "keywords": ["primary keyword", "secondary keyword 1", "secondary keyword 2", "long tail keyword 1", "long tail keyword 2"],
  "image_prompt": "Detailed photorealistic AI image generation prompt for featured image representing this article. Include style details (e.g. flat design, isometric, vibrant tech colors, clean, minimal).",
  "reading_time": 10,
  "author": "DevForDevs",
  "internal_links": [
    { "text": "Website Development Services", "href": "/services" },
    { "text": "Contact DevForDevs", "href": "/contact" }
  ]
}
`
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

function isRetryable(err: any): boolean {
  const msg = String(err?.message ?? err ?? '').toLowerCase()
  return (
    msg.includes('429') ||
    msg.includes('quota') ||
    msg.includes('too many requests') ||
    msg.includes('resource has been exhausted') ||
    msg.includes('503') ||
    msg.includes('overloaded')
  )
}

/**
 * Dynamically discovers models, then tries each one.
 * Returns the parsed blog JSON on success, or null if every model fails.
 */
export async function generateSeoBlog(topic: string, existingTitles: string[] = []): Promise<any | null> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey) {
    console.error('[gemini] GEMINI_API_KEY is not set or empty')
    return null
  }

  const models = await getAvailableModels(apiKey)

  if (models.length === 0) {
    console.error('[gemini] No available models found — API key may be invalid')
    return null
  }

  const { GoogleGenerativeAI } = await import('@google/generative-ai')
  const genAI = new GoogleGenerativeAI(apiKey)
  const prompt = buildPrompt(topic, existingTitles)

  for (const modelName of models) {
    // 2 attempts per model with exponential back-off
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        console.log(`[gemini] Trying model "${modelName}" (attempt ${attempt + 1}/2)`)

        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: { responseMimeType: 'application/json' },
        })

        const result = await model.generateContent(prompt)
        const text = result.response.text()
        const parsed = JSON.parse(text)

        console.log(`[gemini] ✅ Success with model "${modelName}"`)

        // Automatically generate and attach AI cover image
        try {
          console.log(`[gemini] 🎨 Generating AI cover image for: "${parsed.title || topic}"`)
          const coverImage = await generateBlogCoverImage({
            prompt: parsed.image_prompt || '',
            title: parsed.title || topic,
            category: parsed.category || 'Web Development',
            slug: parsed.slug || topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          })
          parsed.featured_image = coverImage
          console.log(`[gemini] 🖼️ Cover image ready: ${coverImage}`)
        } catch (imgErr: any) {
          console.warn(`[gemini] Warning: Image generation skipped:`, imgErr.message)
        }

        return parsed

      } catch (err: any) {
        const msg = String(err?.message ?? err)
        const retryable = isRetryable(err)

        console.error(`[gemini] ❌ Model "${modelName}" attempt ${attempt + 1} failed: ${msg}`)

        if (msg.includes('404') || msg.includes('not found')) {
          console.warn(`[gemini] Model "${modelName}" not available, skipping...`)
          break
        }

        if (retryable && attempt === 0) {
          const waitMs = 10000 + Math.random() * 5000
          console.warn(`[gemini] Rate-limited, waiting ${(waitMs / 1000).toFixed(1)}s...`)
          await sleep(waitMs)
          continue
        }

        break
      }
    }
  }

  console.error(`[gemini] All ${models.length} models exhausted — returning null`)
  return null
}
