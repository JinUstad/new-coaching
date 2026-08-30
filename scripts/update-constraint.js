/**
 * Update the blogs table constraint in Supabase via REST API
 * Then run the seed script
 */
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

async function updateConstraint() {
  console.log('📋 Attempting to update status check constraint...\n')
  
  // Use Supabase Management API to run SQL
  const sql = `
    DO $$
    BEGIN
      ALTER TABLE public.blogs DROP CONSTRAINT IF EXISTS blogs_status_check;
      ALTER TABLE public.blogs ADD CONSTRAINT blogs_status_check 
        CHECK (status IN ('draft', 'published', 'scheduled', 'archived'));
      RAISE NOTICE 'Constraint updated successfully';
    EXCEPTION WHEN OTHERS THEN
      RAISE NOTICE 'Constraint update: %', SQLERRM;
    END $$;
  `
  
  // Try via PostgREST RPC (won't work without a custom function)
  // Instead, let's just test if we can insert a scheduled blog
  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false }
  })
  
  // Test insert with 'scheduled' status to check if constraint exists
  const testSlug = `__test-constraint-${Date.now()}`
  const { data, error } = await supabase
    .from('blogs')
    .insert([{
      title: 'Test Constraint',
      slug: testSlug,
      excerpt: 'test',
      content: 'test',
      meta_title: 'test',
      meta_description: 'test',
      keywords: [],
      category: 'Test',
      tags: [],
      author: 'test',
      reading_time: 1,
      status: 'scheduled',
      source: 'manual',
    }])
    .select('id')
    .single()

  if (error) {
    if (error.message.includes('blogs_status_check') || error.message.includes('check constraint')) {
      console.log('❌ The "scheduled" status is NOT allowed by the current DB constraint.\n')
      console.log('Please run this SQL in Supabase SQL Editor (https://supabase.com/dashboard):\n')
      console.log('  ALTER TABLE public.blogs DROP CONSTRAINT IF EXISTS blogs_status_check;')
      console.log('  ALTER TABLE public.blogs ADD CONSTRAINT blogs_status_check')
      console.log('    CHECK (status IN (\'draft\', \'published\', \'scheduled\', \'archived\'));')
      console.log('\nThen re-run: node scripts/seed-ghaziabad-blogs.js\n')
      return false
    }
    console.log('❌ Other error:', error.message)
    return false
  }

  // Clean up test row
  if (data?.id) {
    await supabase.from('blogs').delete().eq('id', data.id)
    console.log('✅ Constraint allows "scheduled" status! Test row cleaned up.\n')
  }
  return true
}

updateConstraint().catch(console.error)
