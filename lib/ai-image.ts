import { supabaseAdmin } from './supabase'
import fs from 'fs'
import path from 'path'

interface GenerateImageOptions {
  prompt: string
  title: string
  category?: string
  slug: string
}

/**
 * Enhanced prompt builder for ultra-clean, high-aesthetic tech blog hero banners
 */
function buildEnhancedImagePrompt(prompt: string, title: string, category: string = 'Development'): string {
  const cleanTitle = title.replace(/[^\w\s-]/g, '').trim()
  const basePrompt = prompt && prompt.length > 20
    ? prompt
    : `Ultra-modern 3D high-tech illustration for ${cleanTitle} in ${category}, futuristic neon UI components, dark tech aesthetic, cinematic studio lighting, 8k resolution, minimalist developer graphic`

  return `${basePrompt}, 16:9 aspect ratio, clean modern tech aesthetic, glowing accents, cinematic composition, professional developer publication quality, no messy text artifacts`
}

/**
 * Attempts to generate an AI image via Gemini API or Imagen
 */
async function tryGeminiImageGen(enhancedPrompt: string): Promise<Buffer | null> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey) return null

  const candidateModels = [
    'gemini-2.5-flash-image',
    'gemini-3.1-flash-image',
    'gemini-3.1-flash-lite-image',
    'imagen-3.0-generate-002',
    'imagen-4.0-generate-001'
  ]

  for (const model of candidateModels) {
    try {
      if (model.startsWith('imagen-')) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predict?key=${apiKey}`
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: enhancedPrompt }],
            parameters: { sampleCount: 1, aspectRatio: '16:9', outputMimeType: 'image/jpeg' }
          })
        })

        if (res.ok) {
          const data = await res.json()
          const b64 = data.predictions?.[0]?.bytesBase64Encoded
          if (b64) {
            console.log(`[ai-image] ✅ Image generated using Gemini model ${model}`)
            return Buffer.from(b64, 'base64')
          }
        }
      }
    } catch (e: any) {
      // Continue to next model or fallback
    }
  }

  return null
}

/**
 * Fallback to Pollinations AI Flux model (free, instant, ultra high quality)
 */
async function tryPollinationsImageGen(enhancedPrompt: string): Promise<Buffer | null> {
  try {
    const seed = Math.floor(Math.random() * 1000000)
    const encodedPrompt = encodeURIComponent(enhancedPrompt)
    const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=630&model=flux&nologo=true&seed=${seed}`

    console.log(`[ai-image] 🎨 Generating via Flux AI image engine...`)
    const res = await fetch(url, {
      headers: { 'User-Agent': 'DevForDevs-Blog-Generator/2.0' }
    })

    if (res.ok) {
      const arrayBuffer = await res.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      if (buffer.length > 5000) {
        console.log(`[ai-image] ✅ Image generated via Flux AI (${buffer.length} bytes)`)
        return buffer
      }
    }
  } catch (e: any) {
    console.error(`[ai-image] Flux generation error:`, e.message)
  }
  return null
}

/**
 * Ensures the Supabase storage bucket exists
 */
async function ensureBucketExists(bucketName: string = 'blog-images'): Promise<boolean> {
  try {
    const { data: buckets } = await supabaseAdmin.storage.listBuckets()
    if (buckets && !buckets.some(b => b.name === bucketName)) {
      await supabaseAdmin.storage.createBucket(bucketName, { public: true })
    }
    return true
  } catch (e) {
    return false
  }
}

/**
 * Generates an AI blog cover image, uploads it to Supabase Storage, and returns the public CDN URL.
 */
export async function generateBlogCoverImage(options: GenerateImageOptions): Promise<string> {
  const { prompt, title, category = 'Development', slug } = options
  const enhancedPrompt = buildEnhancedImagePrompt(prompt, title, category)
  const filename = `${slug}.jpg`

  let imageBuffer: Buffer | null = await tryGeminiImageGen(enhancedPrompt)

  if (!imageBuffer) {
    imageBuffer = await tryPollinationsImageGen(enhancedPrompt)
  }

  if (imageBuffer) {
    // 1. Save local copy in public/blog-images/ for fast Next.js dev serving
    try {
      const publicDir = path.join(process.cwd(), 'public', 'blog-images')
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true })
      }
      fs.writeFileSync(path.join(publicDir, filename), imageBuffer)
    } catch (e: any) {
      console.warn(`[ai-image] Local save warning:`, e.message)
    }

    // 2. Upload to Supabase Storage (public CDN)
    try {
      await ensureBucketExists('blog-images')
      const { error: uploadError } = await supabaseAdmin.storage
        .from('blog-images')
        .upload(filename, imageBuffer, {
          contentType: 'image/jpeg',
          upsert: true
        })

      if (!uploadError) {
        const { data: publicUrlData } = supabaseAdmin.storage
          .from('blog-images')
          .getPublicUrl(filename)

        if (publicUrlData?.publicUrl) {
          console.log(`[ai-image] 🚀 Uploaded to Supabase CDN: ${publicUrlData.publicUrl}`)
          return publicUrlData.publicUrl
        }
      } else {
        console.warn(`[ai-image] Supabase upload failed:`, uploadError.message)
      }
    } catch (e: any) {
      console.warn(`[ai-image] Storage upload error:`, e.message)
    }

    // Fallback to local public path if Supabase upload had an issue
    return `/blog-images/${filename}`
  }

  // Final fallback: Return direct dynamic AI generator URL
  const seed = Math.floor(Math.random() * 99999)
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=1200&height=630&model=flux&nologo=true&seed=${seed}`
}
