'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ShieldCheck, MessageSquare, BookOpen, HeartHandshake, Sparkles, Terminal, Award, Briefcase } from 'lucide-react'

const benefits = [
  {
    icon: Terminal,
    title: 'Live Sandbox & Code Reviews',
    description: 'Submit your weekly assignments via GitHub pull requests. Receive personalized video code reviews emphasizing architecture, TypeScript types, and Core Web Vitals optimizations.',
    tag: '100% Practical',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'group-hover:border-amber-500/50'
  },
  {
    icon: MessageSquare,
    title: '1-on-1 Direct Mentorship Calls',
    description: 'Get instant live screen-share help resolving complex CSS layout blockers, server route authentication bugs, or database schema design directly from senior developers.',
    tag: 'Personal Attention',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    border: 'group-hover:border-purple-500/50'
  },
  {
    icon: Briefcase,
    title: 'Real-World Production Projects',
    description: 'Build 4+ industry-grade SaaS platforms, School ERP software, e-commerce stores, and native mobile apps that make your portfolio stand out to recruiters worldwide.',
    tag: 'Portfolio Ready',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'group-hover:border-emerald-500/50'
  },
  {
    icon: Award,
    title: 'Certification & Placement Drills',
    description: 'Earn an industry-recognized certificate, participate in mock coding rounds, receive personalized resume reviews, and get direct candidate referrals to tech agencies.',
    tag: 'Career Growth',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'group-hover:border-amber-500/50'
  },
]

export function CoursesBenefits() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE DEVFORDEVS ADVANTAGE</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Why Students & Working Professionals Choose Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            We don&apos;t just sell pre-recorded tutorials. We engineer a high-impact, guided mentorship ecosystem ensuring every student builds production-level software engineering capability.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group p-6 rounded-3xl bg-card border border-border transition-all duration-300 hover:shadow-xl flex flex-col justify-between ${benefit.border}`}
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${benefit.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 ${benefit.color}`} />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-background border border-border text-foreground/80">
                      {benefit.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/40 text-xs font-semibold text-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Guaranteed Outcomes</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
