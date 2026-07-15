import { supabase } from './supabase'
import { Blog } from '@/types/blog'

export async function getAllBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.log('Notice: Blogs table not found or error fetching blogs. Please run the SQL migration.')
    return []
  }

  return data as Blog[]
}

export async function getPublishedBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) {
    console.log('Notice: Blogs table not found or error fetching published blogs. Please run the SQL migration.')
    return []
  }

  return data as Blog[]
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code !== 'PGRST116') { // PGRST116 is "Rows not found"
      console.error('Error fetching blog by slug:', error.message)
    }
    return null
  }

  return data as Blog
}

export async function getRecentBlogs(limit: number = 3): Promise<Blog[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.log('Notice: Blogs table not found or error fetching recent blogs. Please run the SQL migration.')
    return []
  }

  return data as Blog[]
}

export async function createBlog(blog: Blog): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .insert([blog])
    .select()
    .single()

  if (error) {
    console.error('Error creating blog:', error.message)
    throw new Error(error.message)
  }

  return data as Blog
}

export async function updateBlog(id: string, blogUpdates: Partial<Blog>): Promise<Blog | null> {
  const { data, error } = await supabase
    .from('blogs')
    .update({ ...blogUpdates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating blog:', error.message)
    throw new Error(error.message)
  }

  return data as Blog
}

export async function deleteBlog(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('blogs')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting blog:', error.message)
    return false
  }

  return true
}

export async function checkDuplicateSlug(slug: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('blogs')
    .select('id')
    .eq('slug', slug)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error checking duplicate slug:', error.message)
  }

  return !!data
}
