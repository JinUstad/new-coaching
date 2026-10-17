'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { BookOpen, Clock, Users, ArrowRight, Code, Layout, Video, Globe, PenTool, Code2, Server, Cpu, Smartphone, Sparkles } from 'lucide-react'
import { courses } from '@/lib/courses-data'
import { SpotlightCard } from '@/components/spotlight-card'

const iconMap: { [key: string]: any } = {
  Code,
  Layout,
  Video,
  Globe,
  PenTool,
  Code2,
  Server,
  Cpu,
  Smartphone
}

export function Courses() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  })

  const flagshipIds = ['nextjs-mastery', 'design-systems', 'video-motion']
  const flagshipCourses = courses.filter((c) => flagshipIds.includes(c.id))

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
      id="courses"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card/60 relative overflow-hidden border-t border-border/80"
    >
      {/* Ambient background gold glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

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
            <span>DEVFORDEVS ACADEMY &bull; GHAZIABAD &amp; GLOBAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4 tracking-tight">
            Top IT Training &amp;{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 dark:from-amber-200 dark:via-amber-400 dark:to-white bg-clip-text text-transparent">
              Job-Ready Courses in Ghaziabad
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join Ghaziabad&apos;s premier software training institute. Master Web Development, Mobile App Development, MERN &amp; MEAN Stack, UI/UX Design, and Video Editing with live commercial projects and 100% placement support.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
        >
          {flagshipCourses.map((course) => {
            const Icon = iconMap[course.iconName] || BookOpen
            return (
              <SpotlightCard
                key={course.id}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                spotlightColor="rgba(245, 158, 11, 0.12)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className="group p-7 flex flex-col justify-between shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Subtle top sheen */}
                <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-primary/10 to-transparent opacity-50 pointer-events-none" />

                <div className="relative z-10">
                  {/* Category & Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-background/80 border border-primary/25 text-primary backdrop-blur-sm">
                      {course.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-background/90 border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Badges */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground bg-background/70 border border-border/80 p-2 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground bg-background/70 border border-border/80 p-2 rounded-lg">
                      <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{course.students}</span>
                    </div>
                  </div>

                  {/* Curriculum list */}
                  <div className="border-t border-border/60 pt-5 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/90 mb-3">
                      Curriculum Highlights:
                    </h4>
                    <ul className="space-y-2">
                      {course.syllabus.map((module) => (
                        <li key={module.title} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-primary" />
                          <span>{module.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <Link href={`/courses/${course.id}`}>
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 bg-background/90 border border-border/90 hover:border-primary/60 hover:bg-primary/10 text-foreground hover:text-primary rounded-xl text-center text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 relative z-10 group-hover:shadow-md"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.div>
                </Link>
              </SpotlightCard>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

