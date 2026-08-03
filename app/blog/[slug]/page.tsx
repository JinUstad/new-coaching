import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, Clock, ChevronRight, ExternalLink } from 'lucide-react'
import { getBlogBySlug, getAllBlogs, getRelatedBlogs } from '@/lib/blog-service'
import { formatDate } from '@/lib/utils'
import { BlogFeaturedImage } from '@/components/blog-featured-image'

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

// ── Rich Markdown renderer ──────────────────────────────────────────────
function parseFormattedText(text: string): React.ReactNode[] {
  // Regex to match:
  // 1. [text](url)
  // 2. **bold**
  // 3. `inline code`
  const tokenRegex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*|`.*?`)/g
  const parts = text.split(tokenRegex)

  return parts.map((part, i) => {
    if (!part) return null

    // Link: [Text](URL)
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/)
    if (linkMatch) {
      const linkText = linkMatch[1]
      const linkHref = linkMatch[2]
      const isInternal = linkHref.startsWith('/') || linkHref.startsWith('#')
      if (isInternal) {
        return (
          <Link
            key={i}
            href={linkHref}
            className="text-primary hover:underline font-medium inline-flex items-center gap-0.5"
          >
            {linkText}
          </Link>
        )
      }
      return (
        <a
          key={i}
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-medium inline-flex items-center gap-0.5"
        >
          {linkText}
        </a>
      )
    }

    // Bold: **Text**
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={i} className="text-foreground font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }

    // Inline code: `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-muted text-primary text-sm font-mono border border-border"
        >
          {part.slice(1, -1)}
        </code>
      )
    }

    return <span key={i}>{part}</span>
  })
}

function renderContent(raw: string) {
  const lines = raw.split('\n')
  const elements: React.ReactNode[] = []
  let listBuffer: string[] = []
  let orderedListBuffer: string[] = []
  let inCodeBlock = false
  let codeBlockLanguage = ''
  let codeBlockLines: string[] = []

  const flushLists = (key: string) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={`ul-${key}`} className="list-disc ml-6 mb-6 space-y-2">
          {listBuffer.map((item, i) => (
            <li key={i} className="text-muted-foreground text-lg leading-relaxed">
              {parseFormattedText(item.replace(/^[-*]\s+/, ''))}
            </li>
          ))}
        </ul>
      )
      listBuffer = []
    }
    if (orderedListBuffer.length > 0) {
      elements.push(
        <ol key={`ol-${key}`} className="list-decimal ml-6 mb-6 space-y-2">
          {orderedListBuffer.map((item, i) => (
            <li key={i} className="text-muted-foreground text-lg leading-relaxed">
              {parseFormattedText(item.replace(/^\d+\.\s+/, ''))}
            </li>
          ))}
        </ol>
      )
      orderedListBuffer = []
    }
  }

  lines.forEach((line, idx) => {
    const trimmed = line.trim()

    // Handle code blocks
    if (trimmed.startsWith('```')) {
      flushLists(`code-start-${idx}`)
      if (inCodeBlock) {
        // Close code block
        elements.push(
          <div key={`code-${idx}`} className="my-6 rounded-2xl overflow-hidden border border-border bg-card/90 shadow-md">
            {codeBlockLanguage && (
              <div className="px-4 py-2 bg-muted/60 border-b border-border text-xs font-mono text-muted-foreground flex justify-between items-center">
                <span>{codeBlockLanguage}</span>
                <span className="text-[10px] uppercase tracking-wider text-primary font-semibold">DevForDevs Code</span>
              </div>
            )}
            <pre className="p-5 overflow-x-auto text-sm font-mono text-foreground leading-relaxed">
              <code>{codeBlockLines.join('\n')}</code>
            </pre>
          </div>
        )
        inCodeBlock = false
        codeBlockLanguage = ''
        codeBlockLines = []
      } else {
        // Open code block
        inCodeBlock = true
        codeBlockLanguage = trimmed.replace(/^```/, '').trim()
        codeBlockLines = []
      }
      return
    }

    if (inCodeBlock) {
      codeBlockLines.push(line)
      return
    }

    if (!trimmed) {
      flushLists(`blank-${idx}`)
      return
    }

    // Horizontal Rule
    if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
      flushLists(`hr-${idx}`)
      elements.push(<hr key={`hr-${idx}`} className="my-10 border-border" />)
      return
    }

    // Headings
    if (/^####\s/.test(trimmed)) {
      flushLists(`h4-${idx}`)
      elements.push(
        <h4 key={`h4-${idx}`} className="text-xl font-bold text-foreground mt-8 mb-3">
          {parseFormattedText(trimmed.replace(/^####\s/, ''))}
        </h4>
      )
    } else if (/^###\s/.test(trimmed)) {
      flushLists(`h3-${idx}`)
      elements.push(
        <h3 key={`h3-${idx}`} className="text-2xl font-bold text-foreground mt-10 mb-4">
          {parseFormattedText(trimmed.replace(/^###\s/, ''))}
        </h3>
      )
    } else if (/^##\s/.test(trimmed)) {
      flushLists(`h2-${idx}`)
      elements.push(
        <h2 key={`h2-${idx}`} className="text-3xl font-extrabold text-foreground mt-14 mb-6 pb-3 border-b border-border">
          {parseFormattedText(trimmed.replace(/^##\s/, ''))}
        </h2>
      )
    } else if (/^#\s/.test(trimmed)) {
      // Skip top-level H1 as it is rendered in header
      flushLists(`h1-${idx}`)
    } else if (/^>\s/.test(trimmed)) {
      // Blockquote
      flushLists(`quote-${idx}`)
      elements.push(
        <blockquote key={`quote-${idx}`} className="border-l-4 border-primary pl-4 py-2 my-6 bg-primary/5 rounded-r-xl italic text-foreground text-lg">
          {parseFormattedText(trimmed.replace(/^>\s/, ''))}
        </blockquote>
      )
    } else if (/^[-*]\s/.test(trimmed)) {
      listBuffer.push(trimmed)
    } else if (/^\d+\.\s/.test(trimmed)) {
      orderedListBuffer.push(trimmed)
    } else {
      flushLists(`p-${idx}`)
      elements.push(
        <p key={`p-${idx}`} className="text-muted-foreground text-lg leading-relaxed mb-6">
          {parseFormattedText(trimmed)}
        </p>
      )
    }
  })

  flushLists('end')
  return elements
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
    image: [blog.featured_image?.startsWith('http') ? blog.featured_image : `${siteUrl}${blog.featured_image || ''}`],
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
          <div className="mb-12">
            <BlogFeaturedImage
              src={blog.featured_image}
              alt={blog.title}
              title={blog.title}
              category={blog.category}
              priority={true}
              aspectRatio="hero"
            />
          </div>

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
                  <Link href={`/blog/${post.slug}`} key={post.id} className="group flex flex-col bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:shadow-xl transition-all overflow-hidden">
                    <div className="mb-4 rounded-xl overflow-hidden">
                      <BlogFeaturedImage
                        src={post.featured_image}
                        alt={post.title}
                        title={post.title}
                        category={post.category}
                        aspectRatio="card"
                      />
                    </div>
                    <div className="flex-grow">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-primary/10 text-primary mb-3 inline-block">
                        {post.category}
                      </span>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>
                    </div>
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
