'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Briefcase,
  Smartphone,
  Search,
  Zap,
  HeartHandshake,
  Lightbulb,
  Sparkles,
} from 'lucide-react'
import { SpotlightCard } from '@/components/spotlight-card'

const benefits = [
  {
    icon: Briefcase,
    title: 'Professional Approach',
    description:
      'Dedicated to delivering high-quality solutions with attention to detail and timely project completion.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description:
      'Every website and application is optimized for all devices, ensuring perfect user experience everywhere.',
  },
  {
    icon: Search,
    title: 'SEO Optimized',
    description:
      'Built-in SEO best practices ensure your online presence ranks well on search engines.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'Efficient project management and streamlined workflows mean you get results faster without compromising quality.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Support',
    description:
      'Ongoing support and maintenance to ensure your solutions stay secure, updated, and performing optimally.',
  },
  {
    icon: Lightbulb,
    title: 'Modern Tech Stack',
    description:
      'Latest technologies and frameworks to build scalable, maintainable, and future-proof solutions.',
  },
]

export function WhyChooseMe() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="why-choose-me"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border/80 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>THE DEVFORDEVS ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight text-foreground">
            Why High-Growth Teams{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 dark:from-amber-200 dark:via-amber-400 dark:to-white bg-clip-text text-transparent">
              Choose DevForDevs
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover what sets our engineering and mentorship apart, and why agencies and companies trust us to build their products.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <SpotlightCard
                key={benefit.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                spotlightColor="rgba(245, 158, 11, 0.12)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className="p-8 flex flex-col justify-between group shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div>
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    className="w-14 h-14 rounded-2xl bg-background/90 border border-border flex items-center justify-center mb-6 group-hover:border-primary/50 transition-all shadow-sm"
                  >
                    <Icon className="w-7 h-7 text-primary group-hover:text-amber-400 transition-colors" />
                  </motion.div>

                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </SpotlightCard>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
