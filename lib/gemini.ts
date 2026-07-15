import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = process.env.GEMINI_API_KEY || ''
const genAI = new GoogleGenerativeAI(apiKey)

export async function generateSeoBlog(topic: string) {
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY environment variable')
  }

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-pro',
    generationConfig: {
      responseMimeType: 'application/json',
    }
  })

  const prompt = `
You are an Expert Technical Content Writer, Senior SEO Specialist, and Senior Full Stack Developer.
Write a production-ready, highly technical, and educational SEO blog article about: "${topic}".

Requirements:
1. Length: The content should be extensive (roughly equivalent to 1800-2500 words). Expand every section deeply.
2. Tone: Professional, human-written, educational, and easy to understand.
3. No AI-sounding phrases (avoid words like: revolutionary, unlock, game changing, cutting edge).
4. Content Structure must include: Introduction, Why it matters, Step-by-Step Guide, Best Practices, Common Mistakes, Real World Example, Pro Tips, Frequently Asked Questions (5 FAQs), Conclusion, Call To Action.
5. Formatting: Use proper Markdown syntax (##, ###, bullet points, bold) in a SINGLE string for the 'content' field.
6. Internal Linking: Naturally mention placeholders for: Website Development Services, Mobile App Development, School ERP Software, UI/UX Design Services, SEO Services, IT Training, MERN Stack Course, React Course, Backend Development Course, Contact DevForDevs. Do NOT use HTML tags, just text placeholders.
7. Slug: SEO friendly (e.g., best-react-projects-2026).
8. Meta Title: Max 60 characters.
9. Meta Description: Max 155 characters.
10. Keywords: Array of high-value SEO strings.
11. Reading Time: Provide ONLY an integer representing minutes (e.g., 8).
12. Author: 'DevForDevs'.
13. Featured Image: '/images/blogs/${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg'.
14. Tags: Array of 3-5 string tags.

Return ONLY valid JSON with this exact structure:
{
  "title": "",
  "slug": "",
  "excerpt": "",
  "category": "Development",
  "content": "single markdown formatted string containing the entire article body",
  "meta_title": "",
  "meta_description": "",
  "keywords": ["tag1", "tag2"],
  "tags": ["tag1", "tag2"],
  "featured_image": "",
  "reading_time": 8,
  "status": "published",
  "featured": false,
  "author": "DevForDevs"
}
`

  try {
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()
    
    // Parse the JSON strictly
    const parsedData = JSON.parse(responseText)
    return parsedData
  } catch (error: any) {
    console.error('Error generating blog with Gemini:', error)
    throw new Error('Failed to generate SEO blog: ' + error.message)
  }
}
