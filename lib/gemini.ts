/**
 * Gemini AI Blog Generator — Dynamic Model Discovery
 *
 * 1. Fetches available models from Gemini REST API
 * 2. Filters for models that support generateContent
 * 3. Tries each model until one succeeds
 * 4. Returns null if ALL models fail (caller handles dummy fallback)
 */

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
  name: string            // e.g. "models/gemini-2.0-flash"
  displayName: string
  supportedGenerationMethods: string[]
}

/**
 * Calls GET /v1beta/models to discover every available model,
 * then returns only those that support "generateContent", sorted so
 * "flash" models come first (cheapest / highest quota).
 */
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
      .map((m) => m.name.replace('models/', ''))  // strip "models/" prefix
      .sort((a, b) => {
        // Prefer flash-lite → flash → pro (cheapest first)
        const score = (name: string) => {
          if (name.includes('flash-lite') || name.includes('flash-8b')) return 0
          if (name.includes('flash')) return 1
          if (name.includes('pro')) return 2
          return 3
        }
        return score(a) - score(b)
      })

    console.log(`[gemini] Discovered ${contentModels.length} models: ${contentModels.join(', ')}`)
    return contentModels
  } catch (err: any) {
    console.error(`[gemini] Model discovery failed: ${err.message}`)
    return []
  }
}

// ── Blog generation ──────────────────────────────────────────────────────────

function buildPrompt(topic: string): string {
  return `
You are a Senior Technical Content Writer, SEO Specialist, and Full Stack Developer at DevForDevs.
Write a production-ready, comprehensive SEO blog article about: "${topic}"

STRICT REQUIREMENTS:
- Minimum 1800 words of content (count carefully, expand every section)
- Professional, human-written tone (never use: revolutionary, unlock, game-changing, cutting-edge)
- Proper SEO heading structure: one H1 (title), multiple H2s, multiple H3s inside each H2

CONTENT STRUCTURE (use these Markdown headings exactly):
## Introduction
## Why ${topic} Matters in 2026
## Getting Started with ${topic}
## Step-by-Step Guide
## Best Practices and Tips
## Common Mistakes to Avoid
## Real-World Example
## Pro Tips from Experts
## Frequently Asked Questions
## Conclusion
## Ready to Get Started?

INTERNAL LINKS — naturally mention these in the content body (do not use HTML, just note them as: "[Link Text]"):
${INTERNAL_LINKS.map((l) => `- ${l.text}`).join('\n')}

RETURN ONLY valid JSON with this EXACT structure (no extra keys, no markdown wrapper):
{
  "title": "SEO optimized H1 title (include year 2026 if relevant)",
  "slug": "seo-friendly-slug-with-hyphens",
  "excerpt": "Compelling 150-160 character meta excerpt",
  "category": "one of: Web Development | React | Next.js | Node.js | MERN | JavaScript | TypeScript | School ERP | AI | SEO | Digital Marketing | UI/UX | Mobile Apps | Business",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "content": "FULL ARTICLE BODY here as a single Markdown string. Must be 1800+ words. Include H2/H3 headings, bullet points, bold text, internal link mentions.",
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
  "image_prompt": "Detailed photorealistic AI image generation prompt for featured image representing this article",
  "reading_time": 9,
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
export async function generateSeoBlog(topic: string): Promise<any | null> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.error('[gemini] GEMINI_API_KEY is not set or empty')
    return null
  }

  // Verify key is valid by listing models
  const models = await getAvailableModels(apiKey)

  if (models.length === 0) {
    console.error('[gemini] No available models found — API key may be invalid')
    return null
  }

  const { GoogleGenerativeAI } = await import('@google/generative-ai')
  const genAI = new GoogleGenerativeAI(apiKey)
  const prompt = buildPrompt(topic)

  for (const modelName of models) {
    // Each model gets 2 attempts with exponential back-off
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
        return parsed

      } catch (err: any) {
        const msg = String(err?.message ?? err)
        const retryable = isRetryable(err)

        console.error(
          `[gemini] ❌ Model "${modelName}" attempt ${attempt + 1} failed: ${msg}`
        )

        // If it's a 404 (model doesn't exist for this key), skip to next model immediately
        if (msg.includes('404') || msg.includes('not found')) {
          console.warn(`[gemini] Model "${modelName}" not available, skipping...`)
          break
        }

        // On retryable errors, wait before next attempt on same model
        if (retryable && attempt === 0) {
          const waitMs = 10000 + Math.random() * 5000
          console.warn(`[gemini] Rate-limited, waiting ${(waitMs / 1000).toFixed(1)}s...`)
          await sleep(waitMs)
          continue
        }

        // Non-retryable or final attempt → move to next model
        break
      }
    }
  }

  console.error(`[gemini] All ${models.length} models exhausted — returning null`)
  return null
}
