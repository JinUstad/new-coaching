import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, Clock, ChevronRight, ExternalLink } from 'lucide-react'
import { getBlogBySlug, getAllBlogs, getRelatedBlogs } from '@/lib/blog-service'
import { formatDate } from '@/lib/utils'

export const revalidate = 3600

// Pre-generate all published blog slugs for static rendering
export async function generateStaticParams() {
  const blogs = await getAllBlogs()
  return blogs.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) return { title: 'Article Not Found | DevForDevs' }

  return {
    title: `${blog.meta_title} | DevForDevs`,
    description: blog.meta_description,
    keywords: blog.keywords?.join(', ') ?? '',
    alternates: {
      canonical: `https://www.devfordevs.in/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.meta_title,
      description: blog.meta_description,
      url: `https://www.devfordevs.in/blog/${blog.slug}`,
      type: 'article',
      publishedTime: blog.published_at ?? blog.created_at,
      authors: [blog.author],
      images: [{ url: blog.featured_image, width: 1200, height: 630, alt: blog.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.meta_title,
      description: blog.meta_description,
      images: [blog.featured_image],
    },
  }
}

// ── Lightweight Markdown renderer ──────────────────────────────────────────────
function renderContent(raw: string) {
  const lines = raw.split('\n')
  const elements: React.ReactNode[] = []
  let listBuffer: string[] = []

  const flushList = (key: string) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={key} className="list-disc ml-6 mb-6 space-y-1.5">
          {listBuffer.map((item, i) => (
            <li key={i} className="text-muted-foreground text-lg leading-relaxed">
              {parseBold(item.replace(/^[-*]\s+/, ''))}
            </li>
          ))}
        </ul>
      )
      listBuffer = []
    }
  }

  lines.forEach((line, idx) => {
    const trimmed = line.trim()
    if (!trimmed) {
      flushList(`ul-${idx}`)
      return
    }
    if (/^#{1}\s/.test(trimmed)) {
      flushList(`ul-${idx}`)
      // Skip H1 — already rendered as blog title
    } else if (/^#{3}\s/.test(trimmed)) {
      flushList(`ul-${idx}`)
      elements.push(
        <h3 key={idx} className="text-2xl font-bold text-foreground mt-10 mb-4">
          {parseBold(trimmed.replace(/^#{3}\s/, ''))}
        </h3>
      )
    } else if (/^#{2}\s/.test(trimmed)) {
      flushList(`ul-${idx}`)
      elements.push(
        <h2 key={idx} className="text-3xl font-extrabold text-foreground mt-12 mb-5 pb-3 border-b border-border">
          {parseBold(trimmed.replace(/^#{2}\s/, ''))}
        </h2>
      )
    } else if (/^[-*]\s/.test(trimmed)) {
      listBuffer.push(trimmed)
    } else {
      flushList(`ul-${idx}`)
      elements.push(
        <p key={idx} className="text-muted-foreground text-lg leading-relaxed mb-5">
          {parseBold(trimmed)}
        </p>
      )
    }
  })
  flushList('ul-end')
  return elements
}

function parseBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*([^*]+)\*\*/)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-foreground font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

// ───────────────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) notFound()
  
  const relatedBlogs = await getRelatedBlogs(slug, blog.category, 3)

  const siteUrl = 'https://www.devfordevs.in'

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    image: [`${siteUrl}${blog.featured_image}`],
    datePublished: blog.published_at ?? blog.created_at,
    dateModified: blog.updated_at ?? blog.created_at,
    author: { '@type': 'Organization', name: blog.author, url: siteUrl },
    publisher: {
      '@type': 'Organization',
      name: 'DevForDevs',
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo-image.jpg` },
    },
    description: blog.meta_description,
    keywords: blog.keywords?.join(', ') ?? '',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${blog.slug}` },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: blog.title, item: `${siteUrl}/blog/${blog.slug}` },
    ],
  }

  const faqSchema =
    blog.faq && blog.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: blog.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DevForDevs',
    url: siteUrl,
    logo: `${siteUrl}/logo-image.jpg`,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: `${siteUrl}/contact` },
  }

  return (
    <main className="min-h-screen bg-background">
      <script id="schema-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script id="schema-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script id="schema-org" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      {faqSchema && (
        <script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <Navbar />

      <article className="pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground truncate max-w-[200px] sm:max-w-none">{blog.title}</span>
          </nav>

          {/* Article Header */}
          <header className="mb-12 text-center">
            <span className="inline-block px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-xs font-extrabold uppercase tracking-wider mb-6">
              {blog.category}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-foreground leading-tight mb-8 break-words">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                  {blog.author?.[0] ?? 'D'}
                </div>
                <span className="font-semibold text-foreground">{blog.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {blog.published_at ? formatDate(blog.published_at) : blog.created_at ? formatDate(blog.created_at) : ''}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {blog.reading_time} min read
              </div>
            </div>

            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {blog.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Featured Image */}
          {blog.featured_image && (
            <div className="mb-12 w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-border bg-card flex items-center justify-center">
              <img 
                src={blog.featured_image.startsWith('/images/') ? `https://placehold.co/1200x630/1a1a2e/ffffff?text=${encodeURIComponent(blog.title.substring(0, 40))}` : blog.featured_image} 
                alt={blog.title} 
                className="w-full h-full object-cover" 
              />
            </div>
          )}

          {/* Article Body */}
          <div className="prose-container">
            {renderContent(blog.content ?? '')}
          </div>

          {/* FAQ Section */}
          {blog.faq && blog.faq.length > 0 && (
            <section className="mt-16 border-t border-border pt-10">
              <h2 className="text-3xl font-extrabold text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {blog.faq.map((item, i) => (
                  <div key={i} className="bg-card border border-border rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-foreground mb-3">{item.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Internal Links */}
          {blog.internal_links && blog.internal_links.length > 0 && (
            <section className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-5">Explore More from DevForDevs</h3>
              <div className="flex flex-wrap gap-3">
                {blog.internal_links.map((link, i) => (
                  <Link
                    key={i}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-background border border-border rounded-lg text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-all"
                  >
                    {link.text}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related Posts */}
          {relatedBlogs && relatedBlogs.length > 0 && (
            <section className="mt-16 border-t border-border pt-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-8">Related Articles</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {relatedBlogs.map((post) => (
                  <Link href={`/blog/${post.slug}`} key={post.id} className="group block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-all">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-primary/10 text-primary mb-4 inline-block">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-auto pt-4 border-t border-border/50">
                      <Clock className="w-3.5 h-3.5" />
                      {post.reading_time} min read
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <div className="mt-16 pt-10 border-t border-border/80 text-center">
            <h2 className="font-extrabold text-3xl text-foreground mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-lg">
              DevForDevs offers premier Software Development, School ERP Solutions, and professional IT Training courses. Let's transform your digital vision together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/services" className="px-8 py-3.5 bg-card border border-border text-foreground font-bold rounded-xl hover:bg-primary/5 hover:border-primary/50 transition-all">
                Explore Services
              </Link>
              <Link href="/contact" className="px-8 py-3.5 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25">
                Contact Us Today
              </Link>
            </div>
          </div>

        </div>
      </article>

      <Footer />
    </main>
  )
}
