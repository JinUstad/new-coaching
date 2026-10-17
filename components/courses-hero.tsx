'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowDown, Code2, Users, Trophy, Rocket, ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

const techBadges = [
  'React 19',
  'Next.js 15',
  'Node.js',
  'MongoDB',
  'TypeScript',
  'Supabase',
  'Tailwind CSS',
  'Figma UI/UX',
  'Docker & CI/CD',
  'AI Tools'
]

const stats = [
  { label: 'Practical Coding', value: '100%', icon: Code2, desc: 'Zero boring theory' },
  { label: 'Batch Size', value: '1-on-1 & Small', icon: Users, desc: 'Personal attention' },
  { label: 'Production Projects', value: '4+ SaaS Apps', icon: Rocket, desc: 'Portfolio ready' },
  { label: 'Career Support', value: 'Interview Prep', icon: Trophy, desc: 'Mock drills & referrals' }
]

export function CoursesHero() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-primary/15 via-secondary/10 to-accent/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-[10%] w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Top Shimmer Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-primary/15 via-secondary/15 to-accent/15 border border-primary/30 text-foreground text-xs sm:text-sm font-semibold tracking-wide shadow-inner backdrop-blur-md"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>🚀 Best IT Training Institute in Ghaziabad: Web &amp; App Development • MERN &amp; MEAN Stack</span>
          </motion.div>

          {/* Main H1 Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-foreground"
          >
            Master Modern{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Web &amp; App Development
            </span>
            <br />
            Courses in Ghaziabad
          </motion.h1>

          {/* Subtitle with Keyword-Rich SEO */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Join Ghaziabad&apos;s premier software training institute. Build production-grade web applications, iOS/Android mobile apps, and cinematic media with <strong className="text-foreground font-semibold">Web Development, React Native, MERN &amp; MEAN Stack, UI/UX Design, and Video Editing</strong> with 100% placement support.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => {
                const el = document.getElementById('course-catalog-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 cursor-pointer"
            >
              <span>Explore All Courses</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <Link href="/contact" className="w-full sm:w-auto">
              <div className="w-full px-8 py-4 rounded-xl bg-card border border-border hover:border-primary/50 text-foreground hover:text-primary font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md cursor-pointer">
                <span>Book Free Demo Class</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>

          {/* Tech Badges Marquee */}
          <motion.div variants={itemVariants} className="pt-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground/80 font-bold mb-3">
              Technologies You Will Master
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {techBadges.map((badge, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-card/80 border border-border/80 text-foreground/90 hover:border-primary/40 hover:text-primary transition-colors backdrop-blur-sm shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Key Value Metric Cards */}
          <motion.div
            variants={itemVariants}
            className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-card/60 border border-border/70 backdrop-blur-md flex flex-col items-center text-center hover:border-primary/40 transition-all shadow-sm"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-foreground tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-primary mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">
                    {stat.desc}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
