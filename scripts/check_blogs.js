const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function main() {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('id, title, slug, published_at, category, featured_image')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Error fetching blogs:', error)
    return
  }

  console.log(`Total blogs: ${data.length}`)
  data.forEach((b, i) => {
    console.log(`${i + 1}. [${b.category}] ${b.title}`)
    console.log(`   slug: ${b.slug}`)
    console.log(`   featured_image: ${b.featured_image}\n`)
  })
}

main()
