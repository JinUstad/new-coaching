const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

const idsToDelete = [
  '82674894-f10c-43f1-b2f7-f73b08450a0c', // SEO
  'c876fbcf-6080-4ce2-9022-2773a235e776', // UI/UX duplicate
  '448ca4f1-601f-4c06-ad93-9c531b347dc8', // MERN
  '776726e9-aea4-4893-ae28-3874907ad3a7'  // School ERP
]

async function main() {
  console.log(`Deleting ${idsToDelete.length} extra blogs from Aug 2, 2026...`)
  
  for (const id of idsToDelete) {
    const { error } = await supabaseAdmin
      .from('blogs')
      .delete()
      .eq('id', id)
      
    if (error) {
      console.error(`Error deleting blog ${id}:`, error.message)
    } else {
      console.log(`Deleted blog ID: ${id}`)
    }
  }

  console.log('\n--- Remaining blogs in database ---')
  const { data } = await supabaseAdmin
    .from('blogs')
    .select('id, title, slug, published_at, category')
    .order('published_at', { ascending: false })

  data.forEach((b, i) => {
    console.log(`${i + 1}. [${b.published_at}] [${b.category}] ${b.title}`)
  })
}

main()
