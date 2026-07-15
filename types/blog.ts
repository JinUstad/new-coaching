export interface Blog {
  id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  meta_title: string
  meta_description: string
  keywords: string[]
  category: string
  tags: string[]
  featured_image: string
  author: string
  reading_time: number
  status?: string // 'draft' | 'published' | 'archived'
  featured?: boolean
  published_at?: string
  created_at?: string
  updated_at?: string
}
