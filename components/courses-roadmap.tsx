'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Layers, Database, Rocket, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const roadmapSteps = [
  {
    step: 'Phase 01',
    title: 'Foundations & Modern Logic',
    subtitle: 'HTML5, CSS3, Modern ES6+ & Git',
    description: 'Build semantic web layouts, master responsive Flexbox & CSS Grid, DOM mechanics, and asynchronous JavaScript logic from the ground up.',
    skills: ['Semantic HTML5 & Accessibility', 'Responsive CSS Grid & Flexbox', 'ES6+ Asynchronous JavaScript', 'Git & GitHub Version Control'],
    icon: Code2,
    gradient: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    borderGlow: 'group-hover:border-amber-500/50',
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-500/10',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  },
  {
    step: 'Phase 02',
    title: 'Frontend & Framework Mastery',
    subtitle: 'React 19, Next.js 15 App Router & Tailwind',
    description: 'Master component architecture, Server Actions, React Hooks, client/server rendering, Zustand state management, and modern design systems.',
    skills: ['React 19 Hooks & State', 'Next.js 15 App Router Architecture', 'React Server Components (RSC)', 'Tailwind CSS & Framer Motion'],
    icon: Layers,
    gradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
    borderGlow: 'group-hover:border-purple-500/50',
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-500/10',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  },
  {
    step: 'Phase 03',
    title: 'Backend & Cloud Databases',
    subtitle: 'Node.js, Express, MongoDB & Supabase',
    description: 'Engineer high-throughput REST APIs, database schemas, JWT authentication, Supabase Row-Level Security (RLS), and cloud storage pipelines.',
    skills: ['Node.js & Express REST APIs', 'MongoDB & Mongoose Schema Design', 'Supabase & PostgreSQL Integrations', 'JWT Auth & Security Protocols'],
    icon: Database,
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderGlow: 'group-hover:border-emerald-500/50',
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-500/10',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  },
  {
    step: 'Phase 04',
    title: 'Real Projects & Career Launch',
    subtitle: 'Full-Stack Deployment & Interview Prep',
    description: 'Ship 4+ production-ready SaaS applications, configure CI/CD pipelines, optimize for SEO & Core Web Vitals, and crack technical interviews.',
    skills: ['Live SaaS Deployment (Vercel & Cloud)', 'Core Web Vitals & Technical SEO', 'Mock Technical Coding Interviews', 'Production Portfolio & Resume Review'],
    icon: Rocket,
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    borderGlow: 'group-hover:border-amber-500/50',
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-500/10',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  }
]

export function CoursesRoadmap() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>STRUCTURED LEARNING TRAJECTORY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4"
          >
            From Absolute Beginner to{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Industry-Ready Engineer
            </span>
          </motion.h2>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Our battle-tested roadmap guarantees you master full-stack software development systematically with zero fluff and 100% practical coding sprints.
          </motion.p>
        </div>

        {/* Roadmap Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {roadmapSteps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl bg-card border border-border p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${step.borderGlow}`}
              >
                {/* Top ambient glow on card hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className="relative z-10">
                  {/* Step Header Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className={`text-[11px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md border ${step.badgeColor}`}>
                      {step.step}
                    </span>
                    <div className={`w-11 h-11 rounded-xl ${step.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className={`w-5 h-5 ${step.iconColor}`} />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary mb-3">
                    {step.subtitle}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                    {step.description}
                  </p>

                  {/* Key Skills */}
                  <div className="space-y-2 pt-3 border-t border-border/60">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-foreground/80 mb-2">
                      Key Competencies:
                    </div>
                    {step.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${step.iconColor}`} />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Step Indicator */}
                <div className="relative z-10 pt-5 mt-5 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground font-medium">
                  <span>Phase Milestone</span>
                  <span className="font-bold text-foreground">0{idx + 1}/04</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Counseling CTA bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-6 rounded-2xl bg-card border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg"
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Unsure where to begin your journey?</h4>
              <p className="text-xs text-muted-foreground">Talk to our lead instructors for a free 1-on-1 career consultation and skill assessment.</p>
            </div>
          </div>

          <Link href="/contact" className="shrink-0 w-full sm:w-auto">
            <div className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md">
              <span>Book Free Career Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
