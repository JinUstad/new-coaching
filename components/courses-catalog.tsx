'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import {
  BookOpen,
  Clock,
  Users,
  ArrowRight,
  Globe,
  PenTool,
  Code2,
  Compass,
  Server,
  Cpu,
  Smartphone,
  Video,
  Search,
  CheckCircle2,
  Sparkles,
  Layers,
  Code,
  Layout,
  Flame,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { courses } from '@/lib/courses-data'

const iconMap: { [key: string]: any } = {
  Globe,
  PenTool,
  Code2,
  Code,
  Compass,
  Layout,
  Server,
  Cpu,
  Smartphone,
  Video,
  Layers,
}

const CATEGORIES = [
  'All Courses',
  'Full Stack & MERN',
  'Frontend & React',
  'Backend & APIs',
  'UI/UX & Design',
  'Mobile App',
  'AI & Media'
]

const courseBadgeMap: Record<string, { text: string; color: string }> = {
  'nextjs-mastery': { text: '🔥 Flagship 2026', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  'fullstack-dev': { text: '⚡ High Placement', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  'frontend-dev': { text: '⭐ Most Popular', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
  'prompt-engineering': { text: '🤖 AI Special', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  'design-systems': { text: '🎨 Design Track', color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
  'app-dev': { text: '📱 Mobile Native', color: 'bg-teal-500/10 text-teal-400 border-teal-500/20' }
}

export function CoursesCatalog() {
  const { ref, inView } = useInView({
    threshold: 0.05,
    triggerOnce: true,
  })

  const [activeCategory, setActiveCategory] = useState('All Courses')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Category match
      let matchCat = true
      if (activeCategory === 'Full Stack & MERN') {
        matchCat = ['fullstack-dev', 'nextjs-mastery'].includes(course.id)
      } else if (activeCategory === 'Frontend & React') {
        matchCat = ['frontend-dev', 'web-dev'].includes(course.id)
      } else if (activeCategory === 'Backend & APIs') {
        matchCat = ['backend-dev'].includes(course.id)
      } else if (activeCategory === 'UI/UX & Design') {
        matchCat = ['design-systems', 'figma-dev', 'ui-ux'].includes(course.id)
      } else if (activeCategory === 'Mobile App') {
        matchCat = ['app-dev'].includes(course.id)
      } else if (activeCategory === 'AI & Media') {
        matchCat = ['prompt-engineering', 'video-editing', 'video-motion'].includes(course.id)
      }

      // Search match
      const query = searchQuery.toLowerCase().trim()
      const matchSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.tools.some((t) => t.toLowerCase().includes(query))

      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  // Limit display to 6 courses initially when in "All Courses" mode without search to prevent massive scrolling
  const visibleCourses = useMemo(() => {
    if (activeCategory === 'All Courses' && !searchQuery && !showAll) {
      return filteredCourses.slice(0, 6)
    }
    return filteredCourses
  }, [filteredCourses, activeCategory, searchQuery, showAll])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  return (
    <section
      id="course-catalog-section"
      ref={ref}
      className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border/80 relative overflow-hidden"
    >
      {/* Background ambient decorative shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-400/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Compact Section Header */}
        <div className="text-center mb-8 sm:mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-400 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INDUSTRY-ACCREDITED CURRICULUM</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight">
            Explore Professional IT Training Courses
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Hands-on coding bootcamps &amp; design programs with 1-on-1 mentorship, live project code reviews, and placement assistance in Ghaziabad.
          </p>
        </div>

        {/* Compact Search & Category Filter Controls in One Clean Block */}
        <div className="mb-8 space-y-4">
          {/* Centered Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech (e.g. Next.js, MERN, React, Figma)..."
              className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-background border border-border/80 focus:border-amber-400 text-foreground placeholder:text-muted-foreground text-xs sm:text-sm outline-none transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-muted-foreground hover:text-foreground px-2 py-0.5 bg-card rounded border border-border cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Compact Category Tabs Bar (Horizontal scrollable on mobile) */}
          <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat)
                    setShowAll(false)
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'bg-card/70 border border-border/80 text-muted-foreground hover:text-foreground hover:border-amber-400/40'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Compact Course Cards Grid */}
        <AnimatePresence mode="wait">
          {filteredCourses.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-center"
            >
              <p className="text-muted-foreground text-sm mb-4">
                No courses match your search criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All Courses')
                  setSearchQuery('')
                }}
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <motion.div
                key={activeCategory + searchQuery + (showAll ? 'all' : 'compact')}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              >
                {visibleCourses.map((course) => {
                  const Icon = iconMap[course.iconName] || BookOpen
                  const badge = courseBadgeMap[course.id]

                  return (
                    <motion.div
                      key={course.id}
                      whileHover={{ y: -4 }}
                      className="group relative rounded-2xl bg-card/70 backdrop-blur-md border border-border/80 hover:border-amber-400/50 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/5 overflow-hidden"
                    >
                      {/* Top ambient hover accent */}
                      <div className="absolute top-0 right-0 w-28 h-28 bg-amber-400/5 rounded-full blur-xl group-hover:bg-amber-400/10 transition-colors pointer-events-none" />

                      <div className="space-y-3">
                        {/* Header: Track Badge, Optional Flagship Badge, and Icon */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 text-amber-400">
                              {course.category}
                            </span>
                            {badge && (
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badge.color}`}>
                                {badge.text}
                              </span>
                            )}
                          </div>

                          <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0 text-amber-400 group-hover:scale-105 transition-transform">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-amber-400 transition-colors line-clamp-1">
                          {course.title.split(':')[0]}
                        </h3>

                        {/* Description (Concise 2 lines) */}
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                          {course.description}
                        </p>

                        {/* Compact Metadata Row */}
                        <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1 font-semibold text-foreground/90 bg-background/60 px-2 py-1 rounded border border-border/60">
                            <Clock className="w-3 h-3 text-amber-400" />
                            {course.duration}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-foreground/90 bg-background/60 px-2 py-1 rounded border border-border/60">
                            <Users className="w-3 h-3 text-amber-400" />
                            {course.students}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 ml-auto">
                            <CheckCircle2 className="w-3 h-3" />
                            1-on-1 Mentor
                          </span>
                        </div>

                        {/* Tech Stack Mini Tags */}
                        {course.tools && course.tools.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {course.tools.slice(0, 4).map((tool, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2 py-0.5 rounded text-[10px] font-semibold bg-background/80 border border-border/80 text-foreground/80"
                              >
                                {tool}
                              </span>
                            ))}
                            {course.tools.length > 4 && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-background/50 text-muted-foreground">
                                +{course.tools.length - 4}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Primary Single CTA Button */}
                      <div className="pt-4 mt-2 border-t border-border/60">
                        <Link href={`/courses/${course.id}`} className="w-full block">
                          <div className="w-full py-2.5 bg-card hover:bg-amber-400 hover:text-slate-950 border border-border/80 hover:border-amber-400 text-foreground rounded-xl text-center text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm group-hover:shadow-md cursor-pointer">
                            <span>View Full Syllabus &amp; Enroll</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </Link>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>

              {/* "View All Courses" Toggle Button when in All Courses Mode to Prevent Endless Scrolling */}
              {activeCategory === 'All Courses' && !searchQuery && filteredCourses.length > 6 && (
                <div className="pt-4 text-center">
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-card border border-amber-400/30 hover:border-amber-400 text-foreground hover:text-amber-400 text-xs font-bold transition-all shadow-sm hover:shadow-md cursor-pointer"
                  >
                    <span>
                      {showAll
                        ? 'Show Less Courses'
                        : `View All ${filteredCourses.length} Programs`}
                    </span>
                    {showAll ? (
                      <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
