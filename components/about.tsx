'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Sparkles, Cpu, ShieldCheck } from 'lucide-react'

export function About() {
  const { ref, inView } = useInView({
    threshold: 0.2,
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

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  const pillars = [
    {
      icon: Code2,
      title: 'Full-Stack Engineering',
      desc: 'Robust architectures powered by React 19, Next.js, Node.js, and Supabase PostgreSQL with strict type safety.',
      borderGlow: 'hover:border-blue-500/50',
      iconBg: 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    },
    {
      icon: Cpu,
      title: 'Modern AI & Scalability',
      desc: 'Integrating advanced LLM workflows, custom AI automations, and ultra-fast Core Web Vitals optimizations.',
      borderGlow: 'hover:border-sky-500/50',
      iconBg: 'bg-sky-50 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-800',
    },
    {
      icon: ShieldCheck,
      title: 'White-Label & Reliability',
      desc: 'Trusted tech partner for global digital agencies with 100% confidential NDA protection and on-time shipping.',
      borderGlow: 'hover:border-blue-600/50',
      iconBg: 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
    },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-[#070e1e] relative overflow-hidden border-t border-slate-200/80 dark:border-blue-900/40"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div variants={itemVariants} className="mb-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>WHO WE ARE &amp; WHAT WE DO</span>
              </div>
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight"
            >
              Engineering Digital Experiences at{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent">
                DevForDevs
              </span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              We are a dedicated collective of senior full-stack developers, UI/UX engineers, and AI practitioners.
              Whether building bespoke software for ambitious founders or serving as a confidential offshore tech unit for agencies worldwide,
              we bridge creative design with battle-tested code.
            </motion.p>
          </div>

          {/* 3 Pillar Cards */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-6 pt-2"
          >
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className={`p-6 rounded-2xl bg-white dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 ${pillar.borderGlow} transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 group relative overflow-hidden`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${pillar.iconBg} transition-transform group-hover:scale-110`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
