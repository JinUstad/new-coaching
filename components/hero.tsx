'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const techBadges = [
  'Next.js 15',
  'React 19',
  'Node.js',
  'TypeScript',
  'Tailwind CSS',
  'Full-Stack Architecture',
  'Mobile Apps',
  'White-Label Dev',
]

export function Hero() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  return (
    <section
      id="home"
      className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center"
    >
      {/* Floating background shapes */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="w-full max-w-5xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center w-full"
        >
          {/* Top Pill / Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Stack IT Services &amp; White-Label Development</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div className="w-full flex flex-col items-center text-center">
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.12] mb-6 text-center tracking-tight text-foreground"
            >
              Your Development Team,{' '}
              <span className="block mt-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Without the Hiring Overhead.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 text-center max-w-3xl"
            >
              From startups and growing businesses to digital marketing &amp; web agencies worldwide,
              DevForDevs provides reliable web, app, and custom software development solutions.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-8 justify-center w-full sm:w-auto"
            >
              <Link
                href="/contact"
                onClick={() => trackEvent('start_project_click', { source: 'hero_primary' })}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-primary text-white rounded-xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all w-full sm:w-auto text-center cursor-pointer block text-base"
                >
                  Start a Project
                </motion.div>
              </Link>

              <Link
                href="/agency-partner"
                onClick={() => trackEvent('agency_partner_click', { source: 'hero_secondary' })}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 border-2 border-secondary/60 text-secondary bg-secondary/5 hover:bg-secondary/15 rounded-xl font-bold transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center cursor-pointer block text-base"
                >
                  <Users className="w-4 h-4" />
                  Partner With Us
                </motion.div>
              </Link>
            </motion.div>

            {/* Dedicated Agency Callout Banner */}
            <motion.div
              variants={itemVariants}
              className="w-full max-w-2xl mb-12"
            >
              <Link
                href="/agency-partner"
                onClick={() => trackEvent('agency_partner_click', { source: 'hero_banner' })}
                className="group block p-4 sm:p-5 rounded-2xl bg-card/80 border border-secondary/30 hover:border-secondary/60 hover:shadow-lg transition-all text-left relative overflow-hidden backdrop-blur-sm"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-secondary/15 text-secondary shrink-0 mt-0.5 sm:mt-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-secondary mb-0.5">
                        For Digital &amp; Marketing Agencies
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Are you an agency? Let us handle technical development behind the scenes while you focus on your clients.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0 self-end sm:self-center">
                    Explore Partnership
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Tech Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2.5 justify-center max-w-3xl"
            >
              {techBadges.map((badge, index) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                  className="px-3.5 py-1.5 bg-card/90 border border-border/80 rounded-full text-xs font-semibold text-foreground hover:border-primary/50 transition-colors shadow-sm"
                >
                  {badge}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
