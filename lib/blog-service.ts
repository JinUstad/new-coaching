import { supabase, supabaseAdmin } from './supabase'
import { Blog, BlogSummary } from '@/types/blog'

// ─────────────────────────────────────────
// READ  — uses public client (RLS: published only)
// ─────────────────────────────────────────

export async function getAllBlogs(): Promise<BlogSummary[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,published_at,created_at')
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
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,published_at,created_at')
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

export async function getRecentBlogs(limit: number = 3): Promise<BlogSummary[]> {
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

export async function getFeaturedBlogs(limit: number = 3): Promise<BlogSummary[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('id,title,slug,excerpt,category,tags,featured_image,author,reading_time,status,featured,published_at,created_at')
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
// WRITE — uses admin client (bypasses RLS)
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
