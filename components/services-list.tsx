'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Bot,
  Code2,
  Globe,
  Smartphone,
  Wrench,
  Palette,
  Cpu,
  RefreshCw,
  Rocket,
  ArrowRight,
  Sparkles,
  Wrench as WrenchIcon
} from 'lucide-react'
import { OUR_SERVICES, FIXES_BY_AREA } from '@/lib/services-data'

const ICON_MAP: Record<string, React.ElementType> = {
  Bot,
  Code2,
  Globe,
  Smartphone,
  Wrench,
  Palette,
  Cpu,
  RefreshCw,
  Rocket,
}

export function ServicesList() {
  const { ref, inView } = useInView({
    threshold: 0.05,
    triggerOnce: true,
  })

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const cardVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* SECTION 1: OUR SERVICES */}
        <div>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              OUR SERVICES
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              End-to-End Software Delivery
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From artificial intelligence to high-converting web and mobile applications, we craft custom solutions by discipline.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {OUR_SERVICES.map((service) => {
              const IconComp = (service.iconName && ICON_MAP[service.iconName]) ? ICON_MAP[service.iconName] : Sparkles

              return (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  whileHover={{
                    y: -8,
                    boxShadow: '0 20px 25px -5px rgba(37, 99, 235, 0.08)',
                  }}
                  className="p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6 group-hover:from-primary/25 group-hover:to-secondary/25 transition-colors">
                      <IconComp className="w-6 h-6 text-primary" />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform"
                  >
                    <span>Learn Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* SECTION 2: FIXES BY AREA */}
        <div className="pt-12 border-t border-border/70">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
              <WrenchIcon className="w-3.5 h-3.5" />
              FIXES BY AREA
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4">
              Hire a Senior Engineer for Specific Tasks
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Got a specific technical bottleneck, bug, or performance degradation? Hire our expert engineers to audit, refactor, and fix it fast.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {FIXES_BY_AREA.map((fix) => (
              <motion.div
                key={fix.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-background border border-border hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: fix.color || '#10b981' }}
                    />
                    <h3 className="text-lg font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {fix.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4">
                    {fix.description}
                  </p>
                </div>

                <Link
                  href={`/services/${fix.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform"
                >
                  <span>Explore Fix Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
