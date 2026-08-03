const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase environment variables')
  process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function generateAndUploadAIImage(prompt, title, category, slug) {
  const cleanTitle = title.replace(/[^\w\s-]/g, '').trim()
  const finalPrompt = prompt && prompt.length > 20
    ? `${prompt}, 16:9 aspect ratio, clean modern tech aesthetic, glowing neon accents, cinematic composition, professional developer publication quality, no text artifacts`
    : `Ultra-modern 3D high-tech illustration for ${cleanTitle} in ${category}, futuristic neon UI components, dark tech aesthetic, cinematic lighting, 8k resolution, minimalist developer graphic, 16:9 aspect ratio`

  console.log(`\n🎨 Generating AI image for blog: "${title}" (${slug})`)
  console.log(`📝 Prompt: ${finalPrompt.substring(0, 120)}...`)

  const seed = Math.floor(Math.random() * 1000000)
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(finalPrompt)}?width=1200&height=630&model=flux&nologo=true&seed=${seed}`

  try {
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error(`Fetch failed with status ${res.status}`)
    }

    const buffer = Buffer.from(await res.arrayBuffer())
    console.log(`📦 Image downloaded: ${buffer.length} bytes`)

    // Save locally
    const publicDir = path.join(__dirname, '../public/blog-images')
    if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true })
    const localPath = path.join(publicDir, `${slug}.jpg`)
    fs.writeFileSync(localPath, buffer)
    console.log(`💾 Saved locally to public/blog-images/${slug}.jpg`)

    // Upload to Supabase Storage
    const filename = `${slug}.jpg`
    const { error: uploadErr } = await supabaseAdmin.storage
      .from('blog-images')
      .upload(filename, buffer, {
        contentType: 'image/jpeg',
        upsert: true
      })

    if (uploadErr) {
      console.warn(`⚠️ Supabase upload warning:`, uploadErr.message)
      return `/blog-images/${filename}`
    }

    const { data: publicUrlData } = supabaseAdmin.storage
      .from('blog-images')
      .getPublicUrl(filename)

    console.log(`🚀 Uploaded to Supabase Storage: ${publicUrlData.publicUrl}`)
    return publicUrlData.publicUrl
  } catch (err) {
    console.error(`❌ Failed to generate image for "${slug}":`, err.message)
    return null
  }
}

async function main() {
  console.log('=====================================================')
  console.log('🖼️ Generating AI Cover Images for All DevForDevs Blogs')
  console.log('=====================================================')

  // Fetch all blogs
  const { data: blogs, error } = await supabaseAdmin
    .from('blogs')
    .select('id, title, slug, category, image_prompt, featured_image')
    .order('published_at', { ascending: false })

  if (error || !blogs) {
    console.error('Error fetching blogs:', error)
    return
  }

  console.log(`Found ${blogs.length} blogs in database.\n`)

  for (let i = 0; i < blogs.length; i++) {
    const blog = blogs[i]
    console.log(`-----------------------------------------------------`)
    console.log(`[${i + 1}/${blogs.length}] Processing: ${blog.title}`)

    const imageUrl = await generateAndUploadAIImage(
      blog.image_prompt,
      blog.title,
      blog.category,
      blog.slug
    )

    if (imageUrl) {
      const { error: updateErr } = await supabaseAdmin
        .from('blogs')
        .update({ featured_image: imageUrl, updated_at: new Date().toISOString() })
        .eq('id', blog.id)

      if (updateErr) {
        console.error(`❌ DB Update Error for ${blog.slug}:`, updateErr.message)
      } else {
        console.log(`✅ DB successfully updated with AI image URL!`)
      }
    }

    // Cooling down slightly between requests
    if (i < blogs.length - 1) {
      await new Promise(r => setTimeout(r, 1500))
    }
  }

  console.log('\n=====================================================')
  console.log('🎉 All AI blog images generated and updated!')
  console.log('=====================================================')
}

main().catch(err => {
  console.error('Fatal error:', err)
  process.exit(1)
})
