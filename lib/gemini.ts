import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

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

export async function generateSeoBlog(topic: string, retryCount: number = 0): Promise<any> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('Missing GEMINI_API_KEY environment variable')
  }

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-pro',
    generationConfig: { responseMimeType: 'application/json' },
  })

  const prompt = `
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
${INTERNAL_LINKS.map(l => `- ${l.text}`).join('\n')}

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

  try {
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()
    const parsed = JSON.parse(responseText)
    return parsed
  } catch (err: any) {
    if (retryCount < 2) {
      console.warn(`[gemini] Retry ${retryCount + 1} for topic: ${topic}`)
      await new Promise(resolve => setTimeout(resolve, 3000))
      return generateSeoBlog(topic, retryCount + 1)
    }
    throw new Error(`Failed to generate blog after retries: ${err.message}`)
  }
}
