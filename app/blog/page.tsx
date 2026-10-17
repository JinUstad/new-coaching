import { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react'
import { getAllBlogs } from '@/lib/blog-service'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog, Web Development & IT Tutorials | DevForDevs Ghaziabad',
  description: 'Explore the latest tutorials, roadmaps, and insights on Web Development, Mobile App Development, MERN Stack, AI, and Software Engineering by DevForDevs IT Academy Ghaziabad.',
  keywords: [
    'Web Development Blog',
    'MERN Stack Tutorial Ghaziabad',
    'Next.js 15 Tutorials',
    'React 19 Guides',
    'Mobile App Development Articles',
    'Software Architecture',
    'IT Training Institute in Ghaziabad',
    'DevForDevs Blog'
  ],
  alternates: {
    canonical: 'https://www.devfordevs.in/blog',
  },
  openGraph: {
    title: 'Blog & Technical Articles | DevForDevs',
    description: 'Explore the latest articles, tutorials, and insights on Website Development, Mobile App Development, Next.js, AI, and Software Engineering.',
    url: 'https://www.devfordevs.in/blog',
    type: 'website',
    images: ['/logo-image.jpg'],
  },
}

// Ensure the page is dynamically rendered to reflect database changes and URL search queries
export const dynamic = 'force-dynamic'

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const page = typeof resolvedParams.page === 'string' ? parseInt(resolvedParams.page) : 1
  const search = typeof resolvedParams.q === 'string' ? resolvedParams.q.toLowerCase() : ''
  const categoryFilter = typeof resolvedParams.category === 'string' ? resolvedParams.category : ''

  const allBlogs = await getAllBlogs()

  // Apply filters
  let filteredBlogs = allBlogs.filter(blog => blog.status === 'published')
  
  if (search) {
    filteredBlogs = filteredBlogs.filter(blog => 
      blog.title.toLowerCase().includes(search) || 
      blog.excerpt.toLowerCase().includes(search)
    )
  }

  if (categoryFilter) {
    filteredBlogs = filteredBlogs.filter(blog => 
      blog.category.toLowerCase() === categoryFilter.toLowerCase()
    )
  }

  // Pagination logic
  const itemsPerPage = 6
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage)
  const paginatedBlogs = filteredBlogs.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  const uniqueCategories = Array.from(new Set(allBlogs.map(b => b.category)))
  const siteUrl = 'https://www.devfordevs.in'

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'DevForDevs Technical Blog & Tutorials',
    description: 'Explore software development tutorials, web architectures, and engineering articles.',
    url: `${siteUrl}/blog`,
    publisher: {
      '@type': 'Organization',
      name: 'DevForDevs',
      url: siteUrl,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
    ],
  }

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 border-b border-border bg-card overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6">
            THE ACADEMY <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">JOURNAL</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Deep dive into technical tutorials, software architecture, and modern web development practices.
          </p>
          
          {/* Search Bar */}
          <form className="max-w-xl mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              name="q"
              defaultValue={search}
              placeholder="Search articles, tutorials, or keywords..."
              className="w-full pl-12 pr-4 py-4 bg-background border border-border rounded-xl focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-foreground"
            />
          </form>
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link 
              href="/blog" 
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${!categoryFilter ? 'bg-primary text-primary-foreground' : 'bg-background border border-border text-foreground hover:border-primary/50'}`}
            >
              All Topics
            </Link>
            {uniqueCategories.map(cat => (
              <Link 
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`} 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${categoryFilter === cat ? 'bg-primary text-primary-foreground' : 'bg-background border border-border text-foreground hover:border-primary/50'}`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 px-4 max-w-6xl mx-auto min-h-[50vh]">
        {paginatedBlogs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedBlogs.map(blog => (
              <Link key={blog.id} href={`/blog/${blog.slug}`} className="group relative rounded-2xl bg-card border border-border p-7 flex flex-col justify-between transition-all hover:shadow-xl hover:border-primary/50 overflow-hidden">
                <div className="relative z-10 flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary">
                      {blog.category}
                    </span>
                    <div className="flex items-center gap-3 text-muted-foreground text-xs">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {blog.created_at ? formatDate(blog.created_at) : ''}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {blog.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="text-[11px] text-muted-foreground font-medium bg-background px-2 py-0.5 rounded border border-border/60">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="relative z-10 border-t border-border/60 pt-4 mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-xs flex items-center justify-center">
                      {blog.author ? blog.author[0] : 'D'}
                    </div>
                    <h4 className="text-xs font-bold text-foreground">{blog.author}</h4>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium bg-background px-2.5 py-1 rounded-md border border-border">
                    <Clock className="w-3 h-3 text-secondary" />
                    {blog.reading_time} min read
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-foreground mb-2">No articles found</h3>
            <p className="text-muted-foreground">We couldn't find any articles matching your search criteria.</p>
            <Link href="/blog" className="inline-block mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Clear Filters
            </Link>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-16">
            {page > 1 ? (
              <Link href={`/blog?page=${page - 1}${search ? `&q=${search}` : ''}${categoryFilter ? `&category=${categoryFilter}` : ''}`} className="px-5 py-2.5 bg-card border border-border text-foreground rounded-xl font-semibold hover:bg-primary/5 transition-all text-sm">
                Previous
              </Link>
            ) : (
              <button disabled className="px-5 py-2.5 bg-background border border-border text-muted-foreground rounded-xl font-semibold opacity-50 cursor-not-allowed text-sm">
                Previous
              </button>
            )}
            
            <span className="text-sm font-medium text-muted-foreground">
              Page {page} of {totalPages}
            </span>

            {page < totalPages ? (
              <Link href={`/blog?page=${page + 1}${search ? `&q=${search}` : ''}${categoryFilter ? `&category=${categoryFilter}` : ''}`} className="px-5 py-2.5 bg-card border border-border text-foreground rounded-xl font-semibold hover:bg-primary/5 transition-all text-sm">
                Next
              </Link>
            ) : (
              <button disabled className="px-5 py-2.5 bg-background border border-border text-muted-foreground rounded-xl font-semibold opacity-50 cursor-not-allowed text-sm">
                Next
              </button>
            )}
          </div>
        )}
      </section>

      {/* Subscription CTA */}
      <section className="py-20 px-4 bg-primary/5 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-foreground mb-4">Never Miss a Tech Update</h2>
          <p className="text-muted-foreground mb-8">Join thousands of developers receiving our top tutorials and architectural guides directly in their inbox.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input type="email" placeholder="Enter your email address" className="flex-grow px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary/50 text-foreground" required />
            <button type="submit" className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
