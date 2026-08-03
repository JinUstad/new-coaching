const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

async function syncAll() {
  const { data: blogs, error } = await supabase.from('blogs').select('id, slug, title, featured_image')
  if (error) {
    console.error('Error fetching blogs:', error)
    return
  }

  for (const b of blogs) {
    const publicUrl = `https://tbrvqcivcjowtneftstx.supabase.co/storage/v1/object/public/blog-images/${b.slug}.jpg`
    const { error: updateErr } = await supabase.from('blogs').update({ featured_image: publicUrl }).eq('id', b.id)
    if (updateErr) {
      console.error(`Error updating ${b.slug}:`, updateErr.message)
    } else {
      console.log(`✅ ${b.slug} -> ${publicUrl}`)
    }
  }

  console.log('\nFinal DB Status:')
  const { data: updated } = await supabase.from('blogs').select('title, slug, featured_image')
  console.log(JSON.stringify(updated, null, 2))
}

syncAll()
