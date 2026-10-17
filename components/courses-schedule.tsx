'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Sun, Calendar, MessageSquare, ArrowRight, Sparkles, CheckCircle2, Clock } from 'lucide-react'
import Link from 'next/link'

export function CoursesSchedule() {
  const { ref, inView } = useInView({
    threshold: 0.15,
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

  const cardVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const schedules = [
    {
      title: 'Weekday Intensive Cohort',
      tag: '🔥 Most Popular for Fast-Track',
      batchDate: 'New Batch Starting Every Monday',
      timing: 'Daily 2-Hour Live Sprints + Labs',
      description: 'Accelerate your transition into tech with daily structured coding classes, continuous homework review, and real-time Discord debugging support.',
      features: [
        'Monday – Friday structured lectures & live coding',
        'Daily GitHub code reviews & architecture critique',
        'Direct screen-share debugging during the day',
        'Intensive hands-on lab projects & sprint challenges'
      ],
      icon: Sun,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      borderGlow: 'hover:border-amber-500/50'
    },
    {
      title: 'Weekend Executive Track',
      tag: '⭐ Ideal for Working Professionals',
      batchDate: 'Saturday & Sunday Batches',
      timing: '3-Hour Deep-Dive Masterclasses',
      description: 'Designed specifically for college students and working software professionals who want to level up to MERN Stack or Next.js 15 without quitting their job.',
      features: [
        'Saturday & Sunday comprehensive workshops',
        'Recorded replays with lifetime access',
        'Weekly milestone deliverables & mentor check-ins',
        'Collaborative pair-programming with peers'
      ],
      icon: Calendar,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderGlow: 'hover:border-purple-500/50'
    },
    {
      title: '1-on-1 Dedicated Mentorship',
      tag: '🚀 Custom Personalized Pace',
      batchDate: 'Flexible Schedule On-Demand',
      timing: 'Custom Timings Matching Your Zone',
      description: 'Exclusive 1-on-1 coaching with our Principal Engineer. Custom-tailored curriculum suited for your target job profile, freelancing goals, or enterprise software build.',
      features: [
        'Personalized syllabus matching your career goals',
        '100% individual instructor focus in every session',
        'Deep-dive into your custom SaaS codebase & portfolio',
        'Priority interview preparation & direct job referrals'
      ],
      icon: MessageSquare,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderGlow: 'hover:border-emerald-500/50'
    }
  ]

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-t border-border overflow-hidden relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>FLEXIBLE BATCH OPTIONS</span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Weekday, Weekend & 1-on-1 Schedules
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We provide flexible timings to match your personal routine. Choose an intensive day-sprint, weekend masterclasses, or private 1-on-1 mentorship.
          </p>
        </div>

        {/* Schedule Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
        >
          {schedules.map((sched, index) => {
            const Icon = sched.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className={`group relative rounded-3xl bg-background border border-border p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${sched.borderGlow} ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-card border border-border text-foreground">
                      {sched.tag}
                    </span>
                    <div className={`w-11 h-11 rounded-xl ${sched.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${sched.color}`} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {sched.title}
                  </h3>

                  {/* Batch & Timing Pill */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{sched.batchDate}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-medium pl-5.5">
                      {sched.timing}
                    </div>
                  </div>

                  <p className="text-muted-foreground text-xs leading-relaxed mb-6">
                    {sched.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="border-t border-border/60 pt-5 mb-6">
                    <ul className="space-y-2.5">
                      {sched.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Inquire Action Button */}
                <div className="mt-auto pt-2">
                  <Link href="/contact">
                    <div className="w-full py-3 bg-card border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground hover:text-primary rounded-xl text-center text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm">
                      <span>Reserve Your Seat in Next Batch</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
