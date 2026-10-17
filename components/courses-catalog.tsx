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
  Layout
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  return (
    <section
      id="course-catalog-section"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-y border-border relative overflow-hidden"
    >
      {/* Background ambient decorative shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INDUSTRY-ACCREDITED CURRICULUM</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Explore Professional IT Training Courses
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose from our specialized coding bootcamps and design programs. Master MERN Stack, React 19, Next.js 15, Node.js, and Figma through structured 1-on-1 mentorship.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mb-12 space-y-6">
          {/* Search Box */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech stack (e.g. Next.js, MERN, React, Node, Figma)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground text-sm outline-none transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground px-2 py-1 bg-card rounded-md border border-border"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105'
                      : 'bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Course Cards Grid */}
        <AnimatePresence mode="wait">
          {filteredCourses.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center"
            >
              <p className="text-muted-foreground text-base mb-4">
                No courses match your search criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All Courses')
                  setSearchQuery('')
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory + searchQuery}
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredCourses.map((course) => {
                const Icon = iconMap[course.iconName] || BookOpen
                const badge = courseBadgeMap[course.id]

                return (
                  <motion.div
                    key={course.id}
                    whileHover={{ y: -8 }}
                    className="group relative rounded-3xl bg-background border border-border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:border-primary/50 overflow-hidden"
                  >
                    {/* Top ambient hover accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors pointer-events-none" />

                    <div>
                      {/* Top Header: Badge, Category, and Icon */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-card border border-border ${course.color}`}>
                            {course.category}
                          </span>
                          {badge && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${badge.color}`}>
                              {badge.text}
                            </span>
                          )}
                        </div>

                        <div className={`w-11 h-11 rounded-xl ${course.bgColor} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`w-5 h-5 ${course.color}`} />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>

                      {/* Excerpt / Description */}
                      <p className="text-xs text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                        {course.description}
                      </p>

                      {/* Meta Pill Grid */}
                      <div className="grid grid-cols-2 gap-2 mb-5">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-card border border-border p-2.5 rounded-xl">
                          <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate">{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-card border border-border p-2.5 rounded-xl">
                          <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                          <span className="truncate">{course.students}</span>
                        </div>
                      </div>

                      {/* Tech Stack Tags */}
                      {course.tools && course.tools.length > 0 && (
                        <div className="mb-5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-2">
                            Technologies:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {course.tools.slice(0, 5).map((tool, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-card border border-border/80 text-foreground"
                              >
                                {tool}
                              </span>
                            ))}
                            {course.tools.length > 5 && (
                              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-card text-muted-foreground">
                                +{course.tools.length - 5}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Syllabus Snapshot */}
                      <div className="border-t border-border/50 pt-4 mb-6">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground mb-2.5">
                          Core Modules Covered:
                        </h4>
                        <ul className="space-y-1.5">
                          {course.syllabus.slice(0, 3).map((topic, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{topic.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 grid grid-cols-2 gap-2">
                      <Link href={`/courses/${course.id}`} className="w-full">
                        <div className="w-full py-3 bg-card border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground hover:text-primary rounded-xl text-center text-xs font-bold transition-all flex items-center justify-center gap-1">
                          <span>Syllabus</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </Link>

                      <Link href={`/contact?course=${course.id}`} className="w-full">
                        <div className="w-full py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-center text-xs font-bold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-1">
                          <span>Enroll Now</span>
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
