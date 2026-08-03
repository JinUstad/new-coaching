const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

const blogImageUpdates = [
  {
    id: '6d1785d7-4835-4d5e-9a7d-da58507135b4', // Modern UI/UX Design Systems
    featured_image: 'https://images.unsplash.com/photo-1581291518655-9523c932edcf?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'da9fa3e9-4015-42ee-ac3b-4091d41647e4', // AI-Powered Web Applications
    featured_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '822a9891-614a-4764-a456-bbd6ee8d3c37', // Mastering Next.js 15
    featured_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '37c0520e-876d-4aa1-a5d6-c238a03653d6', // Effective CI/CD Pipelines
    featured_image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '5a60a76e-765b-4b49-a80f-964b3441eba5', // Building Scalable Microservices
    featured_image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop'
  }
]

async function main() {
  console.log('Updating blog featured images in database...')
  for (const update of blogImageUpdates) {
    const { error } = await supabaseAdmin
      .from('blogs')
      .update({ featured_image: update.featured_image })
      .eq('id', update.id)

    if (error) {
      console.error(`Failed to update ${update.id}:`, error.message)
    } else {
      console.log(`Updated featured_image for ID ${update.id}`)
    }
  }

  console.log('\nVerification:')
  const { data } = await supabaseAdmin
    .from('blogs')
    .select('title, slug, category, featured_image')
    .order('published_at', { ascending: false })

  console.log(JSON.stringify(data, null, 2))
}

main()
