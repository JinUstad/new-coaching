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
} from 'lucide-react'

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
      className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-[#070e1e] border-y border-slate-200/80 dark:border-blue-900/40 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Lightbulb className="w-3.5 h-3.5 text-blue-500" />
            <span>THE DEVFORDEVS ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
            Why High-Growth Teams{' '}
            <span className="bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent">
              Choose DevForDevs
            </span>
          </h2>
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
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 25px -5px rgba(37, 99, 235, 0.12)',
                }}
                className="p-8 rounded-2xl bg-white dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 hover:border-blue-500/60 transition-all duration-300 group relative overflow-hidden shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 6 }}
                  className="w-14 h-14 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center mb-6 group-hover:border-blue-400 transition-all"
                >
                  <Icon className="w-7 h-7 text-blue-600 dark:text-blue-400 group-hover:text-blue-500 transition-colors" />
                </motion.div>

                <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
