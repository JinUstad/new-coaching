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
      className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(217,119,6,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(245,158,11,0.12),transparent_75%)]"
    >
      {/* Floating background ambient glow orbs */}
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 15, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-16 right-5 sm:right-20 w-72 sm:w-96 h-72 sm:h-96 bg-amber-500/15 rounded-full blur-[110px] pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -15, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-16 left-5 sm:left-20 w-72 sm:w-96 h-72 sm:h-96 bg-yellow-400/10 dark:bg-amber-400/10 rounded-full blur-[110px] pointer-events-none"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center w-full"
        >
          {/* Top Pill / Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-semibold shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Full-Stack IT Services &amp; White-Label Development</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div className="w-full flex flex-col items-center text-center">
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 text-center tracking-tight text-foreground"
            >
              Your Development Team,{' '}
              <span className="block mt-2 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 dark:from-amber-200 dark:via-amber-400 dark:to-yellow-100 bg-clip-text text-transparent">
                Without the Hiring Overhead.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 text-center max-w-3xl"
            >
              From startups and growing businesses to digital marketing &amp; web agencies worldwide,
              DevForDevs provides reliable web, app, and custom software development solutions with production-grade engineering.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-10 justify-center w-full sm:w-auto"
            >
              <Link
                href="/contact"
                onClick={() => trackEvent('start_project_click', { source: 'hero_primary' })}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 dark:from-amber-400 dark:via-amber-500 dark:to-yellow-500 text-slate-950 font-bold rounded-xl shadow-xl shadow-amber-500/20 hover:shadow-amber-500/35 hover:brightness-105 transition-all w-full sm:w-auto text-center cursor-pointer block text-base"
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
                  className="px-8 py-4 border-2 border-amber-500/40 text-amber-700 dark:text-amber-300 bg-white/80 dark:bg-amber-950/20 hover:bg-amber-50 dark:hover:bg-amber-900/30 hover:border-amber-500 rounded-xl font-bold shadow-md shadow-amber-500/10 transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center cursor-pointer block text-base backdrop-blur-sm"
                >
                  <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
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
                className="group block p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0e1a32] border border-blue-200/80 dark:border-blue-900/40 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-500/10 transition-all text-left relative overflow-hidden backdrop-blur-md"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 opacity-80" />
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0 border border-blue-200 dark:border-blue-800">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-0.5">
                        For Digital &amp; Marketing Agencies
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        Are you an agency? Let us handle technical development behind the scenes while you focus on your clients.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-all flex items-center gap-1 shrink-0 self-end sm:self-center">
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
                  className="px-3.5 py-1.5 bg-white dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-sm hover:shadow-blue-500/20 transition-all cursor-default"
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
