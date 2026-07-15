import { GoogleGenerativeAI, GoogleGenerativeAIError } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

// Model priority list: try flash first, fall back to flash-lite on quota errors
const MODEL_PRIORITY = ['gemini-2.5-flash', 'gemini-1.5-flash', 'gemini-1.5-flash-8b']

const MAX_RETRIES = 4
const BASE_DELAY_MS = 5000 // 5 s base — doubles each retry (5s, 10s, 20s, 40s)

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

function is429(err: any): boolean {
  const msg: string = String(err?.message ?? err ?? '')
  return (
    msg.includes('429') ||
    msg.toLowerCase().includes('quota') ||
    msg.toLowerCase().includes('too many requests') ||
    msg.toLowerCase().includes('resource has been exhausted')
  )
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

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

export async function generateSeoBlog(topic: string): Promise<any> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('[gemini] Missing GEMINI_API_KEY environment variable')
  }

  const prompt = buildPrompt(topic)
  let lastError: any = null

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    // Pick a model — escalate to cheaper model after first 2 failures
    const modelName = MODEL_PRIORITY[Math.min(Math.floor(attempt / 2), MODEL_PRIORITY.length - 1)]

    try {
      console.log(`[gemini] Attempt ${attempt + 1}/${MAX_RETRIES + 1} using model: ${modelName}`)

      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { responseMimeType: 'application/json' },
      })

      const result = await model.generateContent(prompt)
      const responseText = result.response.text()

      const parsed = JSON.parse(responseText)
      console.log(`[gemini] Success on attempt ${attempt + 1} using ${modelName}`)
      return parsed

    } catch (err: any) {
      lastError = err

      const errorMsg: string = String(err?.message ?? err ?? 'Unknown error')
      const isQuotaError = is429(err)

      console.error(
        `[gemini] Attempt ${attempt + 1} failed (model: ${modelName}) — ` +
        `${isQuotaError ? '429 QUOTA EXCEEDED' : 'ERROR'}: ${errorMsg}`
      )

      if (attempt === MAX_RETRIES) break

      // Exponential back-off: 5s, 10s, 20s, 40s
      // On 429 errors add extra 15s penalty on top
      const delay = BASE_DELAY_MS * Math.pow(2, attempt) + (isQuotaError ? 15000 : 0)
      console.warn(`[gemini] Waiting ${delay / 1000}s before retry...`)
      await sleep(delay)
    }
  }

  throw new Error(
    `[gemini] Failed to generate blog after ${MAX_RETRIES + 1} attempts. ` +
    `Last error: ${lastError?.message ?? lastError}`
  )
}
