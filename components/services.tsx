'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Globe,
  Code2,
  Smartphone,
  Palette,
  Zap,
  Search,
  TrendingUp,
  Film,
} from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description:
      'Business websites, landing pages, portfolios, and corporate websites built for performance and conversions.',
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Modern scalable web applications using latest technologies and best practices.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Native and cross-platform Android and iOS applications with seamless user experience.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Modern user experiences and intuitive interfaces that users love to interact with.',
  },
  {
    icon: Zap,
    title: 'API Integration',
    description:
      'Payment gateways, third-party APIs, and automation systems integration.',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Technical SEO, on-page optimization, and strategies for better search engine visibility.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description:
      'Growth strategies, content marketing, and online branding solutions.',
  },
  {
    icon: Film,
    title: 'Video Editing',
    description:
      'YouTube videos, reels, shorts, motion graphics, and promotional content.',
  },
]

export function Services() {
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
      id="services"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span>END-TO-END DIGITAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-balance tracking-tight">
            Full-Stack Services{' '}
            <span className="bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent">
              Engineered for Scale
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From modern web apps and mobile solutions to white-label offshore agency support,
            we craft high-performance digital products that drive measurable business results.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            const colorAccents = [
              { bg: 'bg-blue-50 dark:bg-blue-950/80', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800 hover:border-blue-500' },
              { bg: 'bg-sky-50 dark:bg-sky-950/80', text: 'text-sky-600 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-800 hover:border-sky-500' },
              { bg: 'bg-indigo-50 dark:bg-indigo-950/80', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-800 hover:border-indigo-500' },
              { bg: 'bg-cyan-50 dark:bg-cyan-950/80', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-200 dark:border-cyan-800 hover:border-cyan-500' },
            ]
            const accent = colorAccents[index % colorAccents.length]

            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(37,99,235,0.1)' }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 hover:border-blue-500/60 transition-all duration-300 group relative overflow-hidden shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-12 h-12 rounded-xl ${accent.bg} border ${accent.border} flex items-center justify-center mb-4 transition-transform`}
                >
                  <Icon className={`w-6 h-6 ${accent.text}`} />
                </motion.div>

                <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Agency White-Label Callout Banner */}
        <div className="mt-14 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0e1a32] border border-blue-200/80 dark:border-blue-900/40 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden shadow-xl backdrop-blur-md">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 opacity-80" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">
                Digital &amp; Marketing Agencies: Outsource Technical Execution
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                All development services are available under 100% white-label delivery with strict NDA protection and dedicated PM support.
              </div>
            </div>
          </div>
          <a
            href="/agency-partner"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-blue-500/25 transition-all shrink-0 cursor-pointer block text-center"
          >
            Agency Partnership →
          </a>
        </div>
      </div>
    </section>
  )
}
