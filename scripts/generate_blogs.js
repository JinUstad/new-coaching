const { createClient } = require('@supabase/supabase-js')
const { GoogleGenerativeAI } = require('@google/generative-ai')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim()

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase environment variables in .env.local')
  process.exit(1)
}

if (!geminiApiKey) {
  console.error('❌ Missing GEMINI_API_KEY in .env.local')
  process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)
const genAI = new GoogleGenerativeAI(geminiApiKey)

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

const TOPIC_CONFIGS = [
  {
    topic: 'School ERP Software Architecture & Implementation Guide: Transforming Educational Institutions in 2026',
    category: 'School ERP',
    defaultImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop',
    tags: ['School ERP', 'Education Tech', 'Software Architecture', 'PostgreSQL', 'Cloud Infrastructure', '2026']
  },
  {
    topic: 'Complete MERN Stack Developer Roadmap 2026: MongoDB, Express, React 19, and Node.js for Enterprise Scale',
    category: 'MERN',
    defaultImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop',
    tags: ['MERN Stack', 'React 19', 'Node.js', 'MongoDB', 'Full Stack Development', 'Roadmap 2026']
  },
  {
    topic: 'Modern UI/UX Design Systems in Figma: From Design Tokens to Production React Components in 2026',
    category: 'UI/UX',
    defaultImage: 'https://images.unsplash.com/photo-1581291518655-9523c932edcf?q=80&w=1200&auto=format&fit=crop',
    tags: ['UI/UX Design', 'Figma', 'Design Systems', 'Design Tokens', 'Tailwind CSS', 'Frontend Engineering']
  },
  {
    topic: 'Technical SEO for Next.js 15 & Modern Web Applications: Core Web Vitals, Structured Schema, and Edge Indexing in 2026',
    category: 'SEO',
    defaultImage: 'https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?q=80&w=1200&auto=format&fit=crop',
    tags: ['SEO', 'Next.js 15', 'Core Web Vitals', 'Search Engine Optimization', 'Schema Markup', 'Web Performance']
  },
  {
    topic: 'Cross-Platform Mobile App Development with React Native & Expo in 2026: The Complete Engineering Guide',
    category: 'Mobile Apps',
    defaultImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
    tags: ['Mobile Apps', 'React Native', 'Expo', 'iOS Development', 'Android Development', 'TypeScript']
  }
]

const MODELS_PRIORITY = [
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
  'gemini-pro-latest'
]

function buildSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 80)
}

function buildPrompt(topicConfig, existingTitles = []) {
  const existingStr = existingTitles.length > 0
    ? `\nDO NOT generate content identical to existing topics:\n${existingTitles.map(t => `- ${t}`).join('\n')}\n`
    : ''

  return `
You are a Lead Technical Architect, Senior Developer, and SEO Director at DevForDevs (www.devfordevs.in).
Write an authoritative, deeply technical, and actionable blog article about: "${topicConfig.topic}"
${existingStr}

Target Primary Category: ${topicConfig.category}

STRICT CONTENT REQUIREMENTS:
- **Length**: MINIMUM 1800+ words. Do not summarize or cut corners. Expand each section deeply with technical specifications, architecture diagrams (described clearly in markdown text/mermaid), code examples, real-world trade-offs, and step-by-step guidance.
- **Tone**: Senior engineering caliber, authoritative, clear, engaging, and Google EEAT (Experience, Expertise, Authoritativeness, Trustworthiness) compliant.
- **Structure**: Must use clean GitHub Flavored Markdown with exact H2 (##) and H3 (###) headers.
- **Code Blocks**: Include realistic, high-quality TypeScript/JavaScript/SQL/React code blocks where relevant.
- **Internal Links**: Naturally weave markdown links to DevForDevs services and courses into the text:
${INTERNAL_LINKS.map((l) => `- [${l.text}](${l.href})`).join('\n')}

REQUIRED HEADINGS STRUCTURE IN CONTENT:
## Introduction
## Table of Contents
## Core Architecture and Fundamentals
[Expand into 8-12 comprehensive sections/subsections with ### and ####, with practical code and architectural details]
## Real-World Implementation and Case Studies
## Best Practices for Enterprise Teams in 2026
## Common Pitfalls and How to Avoid Them
## Performance and Security Considerations
## Frequently Asked Questions
## Conclusion and Next Steps
## Ready to Transform Your Project? (DevForDevs CTA)

RETURN ONLY a single raw valid JSON object with EXACTLY this structure (no surrounding markdown code blocks, no backticks outside the JSON):
{
  "title": "Compelling, high-converting SEO H1 title with 2026 context",
  "slug": "url-friendly-slug-in-kebab-case",
  "excerpt": "Engaging 150-160 character meta description summarizing the article value proposition",
  "category": "${topicConfig.category}",
  "tags": ${JSON.stringify(topicConfig.tags)},
  "content": "Complete markdown text for the entire article (1800+ words) with all H2/H3 headers, code blocks, lists, and internal links",
  "faq": [
    { "question": "Technical question 1?", "answer": "Detailed, expert answer paragraph." },
    { "question": "Technical question 2?", "answer": "Detailed, expert answer paragraph." },
    { "question": "Technical question 3?", "answer": "Detailed, expert answer paragraph." },
    { "question": "Technical question 4?", "answer": "Detailed, expert answer paragraph." },
    { "question": "Technical question 5?", "answer": "Detailed, expert answer paragraph." }
  ],
  "meta_title": "SEO title under 60 characters",
  "meta_description": "SEO description under 155 characters",
  "keywords": ["keyword 1", "keyword 2", "keyword 3", "keyword 4", "keyword 5", "keyword 6"],
  "image_prompt": "Detailed AI image generation prompt for photorealistic cover visual",
  "reading_time": 10,
  "author": "DevForDevs",
  "internal_links": [
    { "text": "Website Development Services", "href": "/services" },
    { "text": "MERN Stack Course", "href": "/courses" },
    { "text": "Contact DevForDevs", "href": "/contact" }
  ]
}
`
}

async function generateWithGemini(prompt) {
  for (const modelName of MODELS_PRIORITY) {
    try {
      console.log(`🤖 Requesting content from model: ${modelName}...`)
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        }
      })

      const result = await model.generateContent(prompt)
      const text = result.response.text()
      const cleanJson = text.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim()
      const parsed = JSON.parse(cleanJson)
      console.log(`✅ Successfully generated with ${modelName}!`)
      return parsed
    } catch (err) {
      console.warn(`⚠️ Model ${modelName} encountered error: ${err.message.substring(0, 100)}`)
    }
  }
  throw new Error('All candidate Gemini models failed to generate content.')
}

async function generateAndUploadAIImage(prompt, title, category, slug) {
  try {
    const cleanTitle = title.replace(/[^\w\s-]/g, '').trim()
    const finalPrompt = prompt && prompt.length > 20
      ? `${prompt}, 16:9 aspect ratio, clean modern tech aesthetic, glowing accents, cinematic composition, professional developer publication quality, no text artifacts`
      : `Ultra-modern 3D high-tech illustration for ${cleanTitle} in ${category}, futuristic neon UI components, dark tech aesthetic, cinematic lighting, 8k resolution, minimalist developer graphic, 16:9`

    console.log(`🎨 Generating AI image for "${slug}"...`)
    const seed = Math.floor(Math.random() * 1000000)
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(finalPrompt)}?width=1200&height=630&model=flux&nologo=true&seed=${seed}`
    
    const res = await fetch(url)
    if (res.ok) {
      const buffer = Buffer.from(await res.arrayBuffer())
      const filename = `${slug}.jpg`

      // Upload to Supabase Storage
      const { error: uploadError } = await supabaseAdmin.storage
        .from('blog-images')
        .upload(filename, buffer, {
          contentType: 'image/jpeg',
          upsert: true
        })

      if (!uploadError) {
        const { data: publicUrlData } = supabaseAdmin.storage
          .from('blog-images')
          .getPublicUrl(filename)
        if (publicUrlData?.publicUrl) {
          console.log(`✅ Uploaded AI image to Supabase: ${publicUrlData.publicUrl}`)
          return publicUrlData.publicUrl
        }
      }
    }
  } catch (err) {
    console.warn('⚠️ AI image generation error:', err.message)
  }
  return null
}

async function publishBlogToSupabase(blogPayload, defaultImage) {
  const slug = blogPayload.slug ? buildSlug(blogPayload.slug) : buildSlug(blogPayload.title)
  const now = new Date().toISOString()

  // Generate real AI image if not present or placeholder
  let coverImage = blogPayload.featured_image
  if (!coverImage || !coverImage.startsWith('http') || coverImage.includes('unsplash') || coverImage.includes('placehold')) {
    const aiImage = await generateAndUploadAIImage(
      blogPayload.image_prompt,
      blogPayload.title,
      blogPayload.category,
      slug
    )
    if (aiImage) {
      coverImage = aiImage
    }
  }

  // Check if blog already exists
  const { data: existing } = await supabaseAdmin
    .from('blogs')
    .select('id')
    .eq('slug', slug)
    .maybeSingle()

  const record = {
    title: blogPayload.title,
    slug,
    excerpt: blogPayload.excerpt || blogPayload.meta_description || 'In-depth guide by DevForDevs.',
    category: blogPayload.category || 'Development',
    tags: Array.isArray(blogPayload.tags) ? blogPayload.tags : ['DevForDevs', 'Tech'],
    content: blogPayload.content,
    meta_title: (blogPayload.meta_title || blogPayload.title).substring(0, 60),
    meta_description: (blogPayload.meta_description || blogPayload.excerpt || '').substring(0, 155),
    keywords: Array.isArray(blogPayload.keywords) ? blogPayload.keywords : [],
    featured_image: coverImage || defaultImage,
    image_prompt: blogPayload.image_prompt || '',
    reading_time: typeof blogPayload.reading_time === 'number' ? blogPayload.reading_time : 8,
    author: 'DevForDevs',
    status: 'published',
    featured: false,
    source: 'ai',
    faq: Array.isArray(blogPayload.faq) ? blogPayload.faq : [],
    internal_links: Array.isArray(blogPayload.internal_links) ? blogPayload.internal_links : INTERNAL_LINKS.slice(0, 4),
    published_at: now,
    updated_at: now
  }

  if (existing) {
    console.log(`🔄 Updating existing blog: "${record.title}" (${slug})`)
    const { error } = await supabaseAdmin
      .from('blogs')
      .update(record)
      .eq('id', existing.id)

    if (error) {
      console.error('Error updating blog:', error.message)
      throw error
    }
    console.log(`✨ Successfully updated blog: "${record.title}"`)
    return record
  } else {
    console.log(`➕ Inserting new blog: "${record.title}" (${slug})`)
    const { error } = await supabaseAdmin
      .from('blogs')
      .insert([record])

    if (error) {
      console.error('Error inserting blog:', error.message)
      throw error
    }
    console.log(`🎉 Successfully published new blog: "${record.title}"`)
    return record
  }
}

async function main() {
  console.log('====================================================')
  console.log('🚀 DevForDevs AI Blog Generator & Publisher Pipeline')
  console.log('====================================================')

  const { data: existingRecords } = await supabaseAdmin
    .from('blogs')
    .select('title, slug')

  const existingTitles = (existingRecords || []).map(r => r.title)
  console.log(`📚 Found ${existingTitles.length} existing blogs in Supabase database.\n`)

  const targetArg = process.argv[2]
  let queue = TOPIC_CONFIGS

  if (targetArg && targetArg !== '--all') {
    queue = [{
      topic: targetArg,
      category: 'Web Development',
      defaultImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1200&auto=format&fit=crop',
      tags: ['Development', 'Technology', 'DevForDevs', '2026']
    }]
  }

  for (let i = 0; i < queue.length; i++) {
    const config = queue[i]
    console.log(`\n----------------------------------------------------`)
    console.log(`📝 [${i + 1}/${queue.length}] Processing Topic: "${config.topic}"`)
    console.log(`📂 Category: ${config.category}`)

    try {
      const prompt = buildPrompt(config, existingTitles)
      const generated = await generateWithGemini(prompt)

      if (!generated || !generated.title || !generated.content) {
        console.error(`❌ Generation produced invalid format for topic: "${config.topic}"`)
        continue
      }

      await publishBlogToSupabase(generated, config.defaultImage)
      existingTitles.push(generated.title)

      // Short delay between generations to be friendly to rate limits
      if (i < queue.length - 1) {
        console.log('⏳ Cooling down 3s before next topic...')
        await new Promise(r => setTimeout(r, 3000))
      }
    } catch (err) {
      console.error(`❌ Failed to process topic "${config.topic}":`, err.message)
    }
  }

  console.log('\n====================================================')
  console.log('🏁 All blog generation tasks completed!')
  console.log('====================================================')
}

main().catch(err => {
  console.error('Fatal execution error:', err)
  process.exit(1)
})
