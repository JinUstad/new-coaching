'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Users, Zap, Lock, CheckCircle2, Building2 } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const agencyBenefits = [
  {
    icon: ShieldCheck,
    title: '100% White-Label Delivery',
    desc: 'All code, staging environments, and deliverables are branded under your agency name.',
  },
  {
    icon: Lock,
    title: 'Strict Client Protection & NDA',
    desc: 'We never pitch, approach, or market to your clients. Your agency retains complete ownership.',
  },
  {
    icon: Zap,
    title: 'No Payroll or Hiring Overhead',
    desc: 'Instantly expand engineering capacity for incoming client projects without long-term recruitment.',
  },
  {
    icon: Users,
    title: 'Flexible Engagement Models',
    desc: 'Work with us on fixed-cost per-project milestones or dedicated full-stack developer retainers.',
  },
]

const targetAgencies = [
  'Digital Marketing Agencies',
  'SEO Agencies',
  'Branding & Creative Agencies',
  'Web Design Studios',
  'IT Consultancies',
  'Freelance Consultants',
]

export function AgencyBridgeSection() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  })

  return (
    <section
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#080f1e] border-y border-slate-200 dark:border-blue-900/40 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Positioning */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-5">
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              <span>Agency Outsourcing &amp; White-Label</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-tight mb-5 text-balance tracking-tight">
              Scale Your Agency&apos;s Development Capacity{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white">
                Behind The Scenes.
              </span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
              You manage the client strategy and relationships. DevForDevs serves as your invisible,
              reliable offshore technical team handling full-stack web, app, and custom software delivery.
            </p>

            {/* Target Agencies Tags */}
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3">
                Trusted Technical Wing For:
              </div>
              <div className="flex flex-wrap gap-2">
                {targetAgencies.map((agency) => (
                  <span
                    key={agency}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    {agency}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/agency-partner"
                onClick={() => trackEvent('agency_partner_click', { source: 'bridge_section' })}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-xl font-bold shadow-md hover:shadow-xl hover:shadow-blue-500/25 transition-all flex items-center gap-2 cursor-pointer text-sm"
                >
                  Explore Agency Partnership
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
              <Link
                href="/contact"
                onClick={() => trackEvent('start_project_click', { source: 'bridge_section_secondary' })}
                className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-colors px-4 py-3"
              >
                Discuss a Project →
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 4 Feature Value Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 grid sm:grid-cols-2 gap-4"
          >
            {agencyBenefits.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-slate-50/70 dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
