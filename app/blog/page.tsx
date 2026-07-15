'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { blogs, BlogPost } from '@/lib/blogs-data'
import { Calendar, Clock, ArrowLeft, Filter, BookOpen, X, Share2, CornerDownRight, Sparkles, Code, Layout, Cpu } from 'lucide-react'
import Link from 'next/link'

function ExpressSubscriptionForm() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubscribed(true)
      setEmail('')
    }, 1200)
  }

  return (
    <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-pink-500/10 border border-primary/20 relative overflow-hidden shadow-2xl mt-16">
      <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
      
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {!subscribed ? (
          <>
            <h2 className="text-3xl font-extrabold text-foreground mb-4">
              Get DevForDevs Express Weekly
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mb-8 leading-relaxed">
              Join thousands of developers and tech professionals receiving our premium Website Development tutorials, AI prompts, and software engineering insights every Tuesday. Free forever, unsubscribe in one click.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                aria-label="Email address for subscription"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-5 py-3.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-sm transition-all shadow-inner text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Subscribe to DevForDevs Express"
                className="px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all text-sm cursor-pointer disabled:opacity-50 shrink-0"
              >
                {loading ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-6 flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6 animate-pulse">
              <Sparkles className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="text-3xl font-extrabold text-foreground mb-2">You're Subscribed!</h3>
            <p className="text-muted-foreground text-sm sm:text-base mb-6">
              Welcome to the DevForDevs Express feed. Check your inbox this Tuesday for your first professional micro-tutorial drop!
            </p>
            <button
              onClick={() => setSubscribed(false)}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              aria-label="Subscribe another email address"
            >
              Subscribe another email
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

type FilterCategory = 'All' | 'Development' | 'Design' | 'Production' | 'Academy'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All')
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash) {
        const found = blogs.find((b) => b.id === hash)
        if (found) {
          setActiveArticle(found)
        }
      }
    }
    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const filteredBlogs = selectedCategory === 'All'
    ? blogs
    : blogs.filter((b) => b.category === selectedCategory)

  const categories: FilterCategory[] = ['All', 'Development', 'Design', 'Production']

  const handleShare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const url = `${window.location.origin}/blog#${id}`
    navigator.clipboard.writeText(url)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  // Helper to render basic markdown-like content
  const renderContent = (contentArray: string[]) => {
    let inList = false;
    const elements = [];
    let listItems = [];

    for (let i = 0; i < contentArray.length; i++) {
      const para = contentArray[i];

      if (para.startsWith('- ')) {
        listItems.push(<li key={`li-${i}`}>{para.replace('- ', '')}</li>);
        inList = true;
      } else {
        if (inList) {
          elements.push(<ul key={`ul-${i}`} className="list-disc pl-6 mb-6 space-y-2">{listItems}</ul>);
          listItems = [];
          inList = false;
        }

        if (para.startsWith('## ')) {
          elements.push(<h2 key={`h2-${i}`} className="text-2xl sm:text-3xl font-bold text-foreground mt-10 mb-4">{para.replace('## ', '')}</h2>);
        } else if (para.startsWith('### ')) {
          elements.push(<h3 key={`h3-${i}`} className="text-xl sm:text-2xl font-bold text-foreground mt-8 mb-3">{para.replace('### ', '')}</h3>);
        } else {
          elements.push(<p key={`p-${i}`} className="mb-6">{para}</p>);
        }
      }
    }

    if (inList) {
      elements.push(<ul key={`ul-end`} className="list-disc pl-6 mb-6 space-y-2">{listItems}</ul>);
    }

    return elements;
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden relative">
      <Navbar />
      {/* Page Content */}
      <div className="flex-grow pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold mb-4"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PROFESSIONAL TECHNOLOGY BLOG</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold text-foreground mb-4"
            >
              Website Development, AI, Programming & Software Engineering Tutorials
            </motion.h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Explore our latest insights on React.js, Next.js, Node.js, MERN Stack, UI UX design, and SEO. Learn professional IT training and software development strategies.
            </motion.p>
          </div>

          {/* Filters Bar */}
          <motion.nav
            aria-label="Blog Category Filters"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              Filter by:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                    : 'bg-card border-border hover:border-primary/40 text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.nav>

          {/* Blogs Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((post) => (
                <motion.article
                  layout
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setActiveArticle(post)}
                  className={`group rounded-2xl bg-card border border-border p-6 flex flex-col justify-between cursor-pointer transition-all hover:shadow-xl ${post.borderColor}`}
                >
                  <div>
                    {/* Meta info */}
                    <div className="flex justify-between items-center mb-5">
                      <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-background border border-border ${post.color}`}>
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <time dateTime={new Date(post.date).toISOString()}>{post.date}</time>
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    {/* Bottom Metadata row */}
                    <div className="border-t border-border/60 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-xs flex items-center justify-center">
                          {post.author.avatar}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-foreground leading-none mb-0.5">
                            {post.author.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground leading-none">
                            {post.author.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleShare(post.id, e)}
                          aria-label="Share this article"
                          className="p-1.5 rounded-lg border border-border hover:border-primary bg-background text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                          title="Copy Link"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-semibold bg-background px-2.5 py-1 rounded border border-border">
                          <Clock className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Arrow Indicator */}
                    <div className="mt-4 flex justify-end">
                      <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline">
                        Read Full Tutorial
                        <CornerDownRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground">No articles found matching this category.</p>
            </motion.div>
          )}
          
          {/* DEVFORDEVS EXPRESS SECTIONS */}
          <section className="mt-32 pt-24 border-t border-border/80">
            {/* Section 1: Intro Hub */}
            <div className="mb-24">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PROFESSIONAL IT TRAINING ECOSYSTEM</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
                  DevForDevs Express
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  An educational micro-learning program delivering actionable code, UI UX design systems, and AI workflows straight to your inbox to accelerate your software development journey.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-blue-500/40 transition-all shadow-md cursor-pointer"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6">
                      <Code className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Programming & Code Bites</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      Educational, production-ready React hooks, Node.js API patterns, and Tailwind CSS variables. Learn to write clean, maintainable code for robust website development.
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-blue-500 flex items-center gap-1.5">
                    <span>Weekly delivery</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -6 }}
                  className="p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-purple-500/40 transition-all shadow-md cursor-pointer"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-6">
                      <Layout className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">UI UX Design Drops</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      Professional Figma UI kits, responsive layout guidelines, and accessibility best practices designed to bridge the gap between design and frontend development.
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-purple-500 flex items-center gap-1.5">
                    <span>Weekly delivery</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -6 }}
                  className="p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-teal-500/40 transition-all shadow-md cursor-pointer"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-500 flex items-center justify-center mb-6">
                      <Cpu className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">AI & SEO Workflows</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      Learn practical prompt engineering, automated SEO strategies, and modern development workflows to significantly improve your technical productivity.
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-teal-500 flex items-center gap-1.5">
                    <span>Weekly delivery</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Section 2: Perks & Features */}
            <div className="mb-24 py-16 px-8 rounded-3xl bg-gradient-to-br from-card to-background border border-border relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
              <div className="relative z-10 max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-4">
                    The DevForDevs Educational Advantage
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
                    Why developers, designers, and students rely on our IT training digest.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div className="p-6">
                    <div className="text-4xl font-extrabold text-primary mb-3">100%</div>
                    <h4 className="font-bold text-foreground mb-2">Educational Value</h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      We focus entirely on practical knowledge. Get reliable insights, clean architecture files, and verified MERN stack snippets for real projects.
                    </p>
                  </div>
                  <div className="p-6 border-y md:border-y-0 md:border-x border-border/80">
                    <div className="text-4xl font-extrabold text-secondary mb-3">Top</div>
                    <h4 className="font-bold text-foreground mb-2">Industry Strategies</h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      Stay informed about modern SEO algorithms, advanced Next.js routing, and the integration of AI tools in software engineering.
                    </p>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl font-extrabold text-emerald-500 mb-3">1:1</div>
                    <h4 className="font-bold text-foreground mb-2">Community Support</h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      Engage with our instructors. Submit your queries for live feedback and professional optimization from the DevForDevs team.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Subscription CTA */}
            <ExpressSubscriptionForm />
          </section>
        </div>
      </div>
      <Footer />
      {/* Copy Alert Toast */}
      <AnimatePresence>
        {copiedLink && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-white/10 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2"
          >
            <span>✓ Link copied to clipboard! Share it anywhere.</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Premium overlay Modal Reader */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Modal Body */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-background border border-border rounded-2xl shadow-2xl overflow-y-auto flex flex-col"
            >
              {/* Header controls (sticky on top of modal scroll) */}
              <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border/80 px-6 py-4 flex items-center justify-between z-20">
                <button
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article and go back"
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to Journal
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={(e) => handleShare(activeArticle.id, e)}
                    aria-label="Share this article"
                    className="p-2 rounded-xl border border-border bg-card hover:bg-primary/10 hover:border-primary text-muted-foreground hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Share Link
                  </button>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="p-2 rounded-xl bg-card border border-border hover:border-destructive hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    aria-label="Close modal window"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal scroll content */}
              <div className="p-6 sm:p-10 z-10">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-6">
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-card border border-border ${activeArticle.color}`}>
                    {activeArticle.category}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeArticle.date}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-border" aria-hidden="true" />
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeArticle.readTime}
                  </span>
                </div>

                {/* Main title */}
                <h1 id="modal-title" className="text-2xl sm:text-4xl font-extrabold text-foreground leading-tight mb-8">
                  {activeArticle.title}
                </h1>

                {/* Excerpt panel */}
                <div className="p-5 rounded-xl bg-card border border-border/80 text-muted-foreground italic text-sm leading-relaxed mb-8 border-l-4 border-l-primary">
                  "{activeArticle.excerpt}"
                </div>

                {/* Author Info header block */}
                <div className="flex items-center gap-3 bg-card border border-border/50 p-4 rounded-xl mb-8">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold flex items-center justify-center shadow-inner">
                    {activeArticle.author.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-foreground">
                      {activeArticle.author.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {activeArticle.author.role}
                    </p>
                  </div>
                </div>

                {/* Main Paragraphs */}
                <div className="text-foreground/90 text-base leading-relaxed tracking-normal">
                  {renderContent(activeArticle.content)}
                </div>

                {/* Closing CTA */}
                <div className="border-t border-border/80 pt-8 mt-12 text-center">
                  <h4 className="font-extrabold text-lg text-foreground mb-3">Need Professional Website Development or Software Development?</h4>
                  <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                    DevForDevs provides expert IT Training, MERN stack solutions, and custom software development. <Link href="/courses" onClick={() => setActiveArticle(null)} className="text-primary hover:underline font-semibold">Join our IT Courses</Link> or explore our <Link href="/services" onClick={() => setActiveArticle(null)} className="text-primary hover:underline font-semibold">Development Services</Link>.
                  </p>
                  <Link href="/contact" onClick={() => setActiveArticle(null)} className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer">
                    Contact DevForDevs
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
