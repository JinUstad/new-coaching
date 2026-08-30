import { supabase, supabaseAdmin } from './supabase'
import { Blog, BlogSummary } from '@/types/blog'

// ─────────────────────────────────────────
// READ  — uses public client (RLS: published only)
// ─────────────────────────────────────────

export async function getAllBlogs(): Promise<BlogSummary[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,source,published_at,created_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) {
    console.log('[blog-service] getAllBlogs:', error.message)
    return []
  }
  return (data ?? []) as BlogSummary[]
}

export async function getPublishedBlogs(limit?: number): Promise<BlogSummary[]> {
  let query = supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,source,published_at,created_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (limit) query = query.limit(limit)

  const { data, error } = await query

  if (error) {
    console.log('[blog-service] getPublishedBlogs:', error.message)
    return []
  }
  return (data ?? []) as BlogSummary[]
}

export async function getRecentBlogs(limit: number = 6): Promise<BlogSummary[]> {
  return getPublishedBlogs(limit)
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (error) {
    if (error.code !== 'PGRST116') {
      console.log('[blog-service] getBlogBySlug:', error.message)
    }
    return null
  }
  return data as Blog
}

export async function getRelatedBlogs(currentSlug: string, category: string, limit: number = 3): Promise<BlogSummary[]> {
  // Try to find blogs in the same category
  let { data, error } = await supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,source,published_at,created_at')
    .eq('status', 'published')
    .eq('category', category)
    .neq('slug', currentSlug)
    .order('published_at', { ascending: false })
    .limit(limit)
    
  if (error) {
    console.log('[blog-service] getRelatedBlogs:', error.message)
    return []
  }

  // If not enough related blogs in category, fallback to just recent blogs
  if (!data || data.length < limit) {
    const { data: fallbackData } = await supabase
      .from('blogs')
      .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,source,published_at,created_at')
      .eq('status', 'published')
      .neq('slug', currentSlug)
      .order('published_at', { ascending: false })
      .limit(limit)
      
    return (fallbackData ?? []) as BlogSummary[]
  }

  return (data ?? []) as BlogSummary[]
}

export async function getFeaturedBlogs(limit: number = 3): Promise<BlogSummary[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,source,published_at,created_at')
    .eq('status', 'published')
    .eq('featured', true)
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.log('[blog-service] getFeaturedBlogs:', error.message)
    return []
  }
  return (data ?? []) as BlogSummary[]
}

// ─────────────────────────────────────────
// WRITE & CRON OPS — uses admin client
// ─────────────────────────────────────────

export async function createBlog(blog: Blog): Promise<Blog | null> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .insert([blog])
    .select()
    .single()

  if (error) {
    console.error('[blog-service] createBlog:', error.message)
    throw new Error(error.message)
  }
  return data as Blog
}

export async function updateBlog(id: string, updates: Partial<Blog>): Promise<Blog | null> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('[blog-service] updateBlog:', error.message)
    throw new Error(error.message)
  }
  return data as Blog
}

export async function deleteBlog(id: string): Promise<boolean> {
  const { error } = await supabaseAdmin
    .from('blogs')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('[blog-service] deleteBlog:', error.message)
    return false
  }
  return true
}

export async function checkDuplicateSlug(slug: string): Promise<boolean> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('id')
    .eq('slug', slug)
    .maybeSingle()

  if (error) {
    console.log('[blog-service] checkDuplicateSlug:', error.message)
  }
  return !!data
}

export async function getAllBlogTitles(): Promise<{ title: string, slug: string }[]> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('title, slug')
    
  if (error) {
    console.log('[blog-service] getAllBlogTitles:', error.message)
    return []
  }
  return data ?? []
}

export async function getLastPublishedBlogDate(): Promise<Date | null> {
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .select('published_at')
    .neq('source', 'dummy') // Only check real AI or manual blogs
    .order('published_at', { ascending: false })
    .limit(1)
    .maybeSingle()
    
  if (error || !data || !data.published_at) {
    return null
  }
  
  return new Date(data.published_at)
}

export async function getDummyBlogCount(): Promise<number> {
  const { count, error } = await supabaseAdmin
    .from('blogs')
    .select('*', { count: 'exact', head: true })
    .eq('source', 'dummy')
    
  if (error) return 0
  return count ?? 0
}

export async function getRealBlogCount(): Promise<number> {
  const { count, error } = await supabaseAdmin
    .from('blogs')
    .select('*', { count: 'exact', head: true })
    .neq('source', 'dummy')
    
  if (error) return 0
  return count ?? 0
}

/**
 * Auto-publish scheduled blogs whose published_at date has passed.
 * Called by the cron job at the start of each run.
 */
export async function publishScheduledBlogs(): Promise<number> {
  const now = new Date().toISOString()
  
  const { data, error } = await supabaseAdmin
    .from('blogs')
    .update({ status: 'published', updated_at: now })
    .eq('status', 'scheduled')
    .lte('published_at', now)
    .select('id, title, slug')
  
  if (error) {
    console.error('[blog-service] publishScheduledBlogs:', error.message)
    return 0
  }
  
  const count = data?.length ?? 0
  if (count > 0) {
    console.log(`[blog-service] 📢 Auto-published ${count} scheduled blog(s):`)
    data?.forEach(b => console.log(`  → "${b.title}" (${b.slug})`))
  }
  return count
}
