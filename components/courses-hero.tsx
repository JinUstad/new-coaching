'use client'

import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowDown,
  Code2,
  Users,
  Trophy,
  Rocket,
  ArrowRight,
  ShieldCheck,
  Terminal,
  Play,
  CheckCircle2,
  Laptop,
  Flame,
  Star
} from 'lucide-react'
import Link from 'next/link'

const techBadges = [
  'React 19',
  'Next.js 15',
  'Node.js',
  'MongoDB',
  'TypeScript',
  'Tailwind CSS',
  'UI/UX Figma',
  'React Native',
  'AI Integration'
]

const stats = [
  { label: 'Practical Coding', value: '100%', icon: Code2, desc: 'Zero boring theory' },
  { label: 'Batch Size', value: '1-on-1 & Max 8', icon: Users, desc: 'Personal mentor' },
  { label: 'Production Apps', value: '4+ Live SaaS', icon: Rocket, desc: 'Portfolio ready' },
  { label: 'Career Referral', value: '100% Support', icon: Trophy, desc: 'Mock interviews' }
]

export function CoursesHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background border-b border-border/60">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[400px] bg-gradient-to-tr from-amber-500/15 via-yellow-400/10 to-amber-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-20 right-[5%] w-80 h-80 bg-amber-400/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Split-Screen Hero Grid: Left Content / Right Visual Console */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Heading, SEO Copy, Metrics & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Shimmer Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-400 text-xs font-bold tracking-wide shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <span>🔥 Best IT Training Institute in Ghaziabad • 2026 Batch</span>
            </div>

            {/* Main H1 Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.12] tracking-tight text-foreground">
              Master Full-Stack{' '}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                Web &amp; App Engineering
              </span>{' '}
              With Live Mentors
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-normal">
              Join Ghaziabad&apos;s elite software training institute. Build production SaaS apps, mobile apps, and design systems with <strong className="text-foreground font-semibold">Next.js 15, MERN Stack, React Native, UI/UX, and Video Editing</strong> backed by 1-on-1 code reviews and 100% placement support.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('course-catalog-section')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-3.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-bold rounded-xl hover:shadow-xl hover:shadow-amber-400/25 transition-all flex items-center gap-2.5 cursor-pointer text-sm shadow-md"
              >
                <span>Explore All Courses</span>
                <ArrowDown className="w-4 h-4 stroke-[2.5]" />
              </button>

              <Link href="/contact">
                <div className="px-6 py-3.5 rounded-xl bg-card/80 backdrop-blur-md border border-border/80 hover:border-amber-400/40 text-foreground font-semibold flex items-center gap-2 text-sm hover:text-amber-400 transition-all cursor-pointer shadow-sm">
                  <span>Book Free 1-on-1 Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-2">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground/80 mb-2">
                Core Industry Technologies Taught
              </div>
              <div className="flex flex-wrap gap-2">
                {techBadges.map((badge, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-card/70 border border-border/80 text-foreground/80 hover:border-amber-400/30 transition-colors shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* 4 Stats Grid */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-card/50 border border-border/70 backdrop-blur-md hover:border-amber-400/30 transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center mb-1.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-base sm:text-lg font-black text-foreground tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-bold text-amber-400">
                      {stat.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column: Split-Screen Visual Code & Student Showcase Console */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Glowing Glass Frame */}
            <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-amber-400 via-yellow-400/40 to-amber-600/20 shadow-2xl shadow-amber-500/10">
              <div className="rounded-[22px] bg-[#0c0d12]/95 backdrop-blur-2xl p-6 sm:p-7 border border-white/5 space-y-5 text-left overflow-hidden relative">
                
                {/* Decorative golden ambient beam */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

                {/* Terminal Window Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs font-mono text-zinc-400 ml-2">devfordevs-academy.tsx</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    ● Ready to Compile
                  </span>
                </div>

                {/* Simulated Code Snippet */}
                <div className="font-mono text-xs leading-relaxed text-zinc-300 space-y-1.5">
                  <div>
                    <span className="text-amber-400 font-bold">import</span> &#123; <span className="text-cyan-300">Student</span>, <span className="text-cyan-300">LiveProject</span> &#125; <span className="text-amber-400 font-bold">from</span> <span className="text-emerald-300">&apos;@devfordevs/academy&apos;</span>
                  </div>
                  <div className="text-zinc-500">// Intensive 1-on-1 Software Coaching</div>
                  <div>
                    <span className="text-purple-400 font-bold">async function</span> <span className="text-yellow-300">buildTechCareer</span>() &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-amber-400 font-bold">const</span> student = <span className="text-amber-400 font-bold">await</span> Student.<span className="text-cyan-300">enroll</span>(&#123;
                  </div>
                  <div className="pl-8 text-zinc-400">
                    mode: <span className="text-emerald-300">&apos;1-on-1 Mentorship&apos;</span>,
                  </div>
                  <div className="pl-8 text-zinc-400">
                    dailyCodeReviews: <span className="text-purple-300">true</span>,
                  </div>
                  <div className="pl-8 text-zinc-400">
                    projects: [<span className="text-emerald-300">&apos;Next.js SaaS&apos;</span>, <span className="text-emerald-300">&apos;Mobile App&apos;</span>],
                  </div>
                  <div className="pl-8 text-zinc-400">
                    placementSupport: <span className="text-emerald-300">&apos;100% Guaranteed&apos;</span>
                  </div>
                  <div className="pl-4">&#125;)</div>
                  <div className="pl-4">
                    <span className="text-amber-400 font-bold">return</span> student.<span className="text-cyan-300">launchCareer</span>()
                  </div>
                  <div>&#125;</div>
                </div>

                {/* Live Output Card Inside Terminal */}
                <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      Build Output
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">Turbopack: 420ms</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>✓ Compiled 4 Full Stack SaaS apps</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-amber-300 font-mono">
                    <Star className="w-4 h-4 shrink-0 fill-amber-300" />
                    <span>✓ 100% Student Code Approved by Mentors</span>
                  </div>
                </div>

                {/* Floating Student Trust Bar */}
                <div className="pt-2 flex items-center justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <span className="w-7 h-7 rounded-full bg-amber-500 border-2 border-black flex items-center justify-center text-[10px] font-bold text-slate-950">JD</span>
                      <span className="w-7 h-7 rounded-full bg-yellow-400 border-2 border-black flex items-center justify-center text-[10px] font-bold text-slate-950">AK</span>
                      <span className="w-7 h-7 rounded-full bg-amber-300 border-2 border-black flex items-center justify-center text-[10px] font-bold text-slate-950">RS</span>
                    </div>
                    <span className="font-semibold text-zinc-300 text-xs">450+ Alumni Working</span>
                  </div>
                  <span className="text-amber-400 font-bold text-xs flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    Top Rated in NCR
                  </span>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
