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
  featured_image?: string
  image_prompt?: string
  author: string
  reading_time: number
  status?: 'draft' | 'published' | 'scheduled' | 'archived'
  featured?: boolean
  source?: 'ai' | 'dummy' | 'manual'
  faq?: Array<{ question: string; answer: string }>
  internal_links?: Array<{ text: string; href: string }>
  published_at?: string
  created_at?: string
  updated_at?: string
}

export interface BlogSummary {
  id?: string
  title: string
  slug: string
  excerpt: string
  category: string
  tags: string[]
  featured_image?: string
  author: string
  reading_time: number
  status?: string
  featured?: boolean
  source?: string
  published_at?: string
  created_at?: string
}
