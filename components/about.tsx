'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Sparkles, Cpu, ShieldCheck } from 'lucide-react'
import { SpotlightCard } from '@/components/spotlight-card'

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
    },
    {
      icon: Cpu,
      title: 'Modern AI & Scalability',
      desc: 'Integrating advanced LLM workflows, custom AI automations, and ultra-fast Core Web Vitals optimizations.',
    },
    {
      icon: ShieldCheck,
      title: 'White-Label & Reliability',
      desc: 'Trusted tech partner for global digital agencies with 100% confidential NDA protection and on-time shipping.',
    },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card/40 relative overflow-hidden border-t border-border/80"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>WHO WE ARE &amp; WHAT WE DO</span>
              </div>
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight"
            >
              Engineering Digital Experiences at{' '}
              <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 dark:from-amber-200 dark:via-amber-400 dark:to-white bg-clip-text text-transparent">
                DevForDevs
              </span>
            </motion.h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full my-6" />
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
                <SpotlightCard
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  spotlightColor="rgba(245, 158, 11, 0.12)"
                  borderColor="rgba(245, 158, 11, 0.35)"
                  className="p-8 group shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-background/90 border border-border flex items-center justify-center mb-6 group-hover:border-primary/50 transition-all shadow-sm">
                      <Icon className="w-7 h-7 text-primary group-hover:text-amber-400 transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </SpotlightCard>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
