'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from 'lucide-react'
import { Blog, BlogSummary } from '@/types/blog'
import { formatDate } from '@/lib/utils'
import { SpotlightCard } from '@/components/spotlight-card'

interface LatestBlogsProps {
  blogs: (BlogSummary | Blog)[];
}

export function LatestBlogs({ blogs }: LatestBlogsProps) {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  })

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="blog-preview"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card/60 border-t border-border/80 overflow-hidden relative"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>LEARN &amp; GROW &bull; TECH INSIGHTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4 tracking-tight">
            Latest Insights &amp;{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 dark:from-amber-200 dark:via-amber-400 dark:to-white bg-clip-text text-transparent">
              Technical Blogs
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            In-depth engineering tutorials, Next.js architecture breakdowns, full stack mastery, and modern web development best practices.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-16"
        >
          {blogs.slice(0, 3).map((post) => (
            <SpotlightCard
              key={post.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              spotlightColor="rgba(245, 158, 11, 0.12)"
              borderColor="rgba(245, 158, 11, 0.35)"
              className="group p-7 flex flex-col justify-between shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="relative z-10 flex-grow">
                {/* Category & Metadata */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-background/80 border border-primary/25 text-primary backdrop-blur-sm">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-muted-foreground text-xs">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary/70" />
                      {post.created_at ? formatDate(post.created_at) : ''}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <div className="mb-3 text-xs font-semibold text-primary">
                  {post.tags?.slice(0, 3).map((tag, i) => (
                    <span key={i} className="mr-2 px-2 py-0.5 bg-primary/10 border border-primary/20 rounded-full text-primary">{tag}</span>
                  ))}
                </div>
                
                {/* Excerpt */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Author & Read Time */}
              <div className="relative z-10 border-t border-border/80 pt-4 mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary via-amber-400 to-amber-600 text-slate-950 font-black text-xs flex items-center justify-center shadow-sm">
                    {post.author ? post.author[0] : 'D'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground leading-none mb-0.5">
                      {post.author}
                    </h4>
                  </div>
                </div>
                
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium bg-background/70 px-2 py-1 rounded border border-border/80 shrink-0">
                  <Clock className="w-3 h-3 text-primary" />
                  {post.reading_time} min read
                </span>
              </div>

              {/* Read Link */}
              <div className="mt-5 relative z-10">
                <Link href={`/blog/${post.slug}`}>
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-2.5 bg-background/90 border border-border hover:border-primary/60 hover:text-primary rounded-xl text-center text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 group-hover:shadow-md"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.div>
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>

        {/* See More Blogs Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link href="/blog">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-primary via-amber-400 to-amber-600 text-slate-950 rounded-xl font-black shadow-lg shadow-primary/20 hover:shadow-primary/35 transition-all cursor-pointer text-sm sm:text-base"
            >
              <span>See More Blogs</span>
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
