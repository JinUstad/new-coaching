import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, Clock, ArrowLeft, ChevronRight, User } from 'lucide-react'
import { getBlogBySlug, getRecentBlogs } from '@/lib/blog-service'
import { formatDate } from '@/lib/utils'

export const revalidate = 3600

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const blog = await getBlogBySlug(resolvedParams.slug)

  if (!blog) {
    return { title: 'Article Not Found | DevForDevs' }
  }

  return {
    title: `${blog.meta_title} | DevForDevs`,
    description: blog.meta_description,
    keywords: blog.keywords ? blog.keywords.join(', ') : '',
    alternates: {
      canonical: `https://www.devfordevs.in/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.meta_title,
      description: blog.meta_description,
      url: `https://www.devfordevs.in/blog/${blog.slug}`,
      type: 'article',
      publishedTime: blog.created_at,
      authors: [blog.author],
      images: [
        {
          url: blog.cover_image,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.meta_title,
      description: blog.meta_description,
      images: [blog.cover_image],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params;
  const blog = await getBlogBySlug(resolvedParams.slug)

  if (!blog) {
    notFound()
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    image: [`https://www.devfordevs.in${blog.cover_image}`],
    datePublished: blog.created_at,
    dateModified: blog.created_at,
    author: {
      '@type': 'Organization',
      name: blog.author,
      url: 'https://www.devfordevs.in',
    },
    publisher: {
      '@type': 'Organization',
      name: 'DevForDevs',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.devfordevs.in/logo-image.jpg',
      },
    },
    description: blog.meta_description,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.devfordevs.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.devfordevs.in/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: blog.title,
        item: `https://www.devfordevs.in/blog/${blog.slug}`,
      },
    ],
  }

  // Simple Markdown-style parser for the content array
  const renderContentBlock = (block: string, index: number) => {
    if (block.startsWith('### ')) {
      return <h3 key={index} className="text-2xl font-bold text-foreground mt-10 mb-4">{block.replace('### ', '')}</h3>
    }
    if (block.startsWith('## ')) {
      return <h2 key={index} className="text-3xl font-extrabold text-foreground mt-12 mb-6 border-b border-border pb-3">{block.replace('## ', '')}</h2>
    }
    if (block.startsWith('- ')) {
      return <li key={index} className="text-muted-foreground ml-6 mb-2 list-disc">{block.replace('- ', '')}</li>
    }
    
    // Convert bold text
    const boldParsed = block.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i} className="text-foreground font-semibold">{part}</strong> : part))
    
    return <p key={index} className="text-muted-foreground text-lg leading-relaxed mb-6">{boldParsed}</p>
  }

  return (
    <main className="min-h-screen bg-background">
      <script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      
      <Navbar />

      <article className="pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground truncate">{blog.title}</span>
          </div>

          {/* Header */}
          <div className="mb-12 text-center">
            <span className="inline-block px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-xs font-extrabold uppercase tracking-wider mb-6">
              {blog.category}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground leading-tight mb-8">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground font-bold">
                  {blog.author ? blog.author[0] : 'D'}
                </div>
                <span className="font-semibold text-foreground">{blog.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {blog.created_at ? formatDate(blog.created_at) : ''}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {blog.read_time}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            {blog.content.map((block, index) => renderContentBlock(block, index))}
          </div>

          {/* Footer CTA */}
          <div className="mt-16 pt-10 border-t border-border/80 text-center">
            <h4 className="font-extrabold text-2xl text-foreground mb-4">Want to build something amazing?</h4>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              DevForDevs offers premier Software Development and IT Training. Transform your digital footprint today.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/services" className="px-8 py-3 bg-card border border-border text-foreground font-bold rounded-xl hover:bg-primary/5 transition-all">
                Explore Services
              </Link>
              <Link href="/contact" className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
