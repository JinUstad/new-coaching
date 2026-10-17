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
import { SpotlightCard } from '@/components/spotlight-card'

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
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span>END-TO-END DIGITAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-balance tracking-tight text-foreground">
            Full-Stack Services{' '}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
              Engineered for Scale
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full mb-6" />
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
          {services.map((service) => {
            const Icon = service.icon

            return (
              <SpotlightCard
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className="p-6 transition-all duration-300 group shadow-md hover:shadow-xl hover:shadow-primary/10 flex flex-col justify-between"
              >
                <div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-4 transition-transform shadow-sm group-hover:border-primary/50"
                  >
                    <Icon className="w-6 h-6 text-primary group-hover:text-amber-400 transition-colors" />
                  </motion.div>

                  <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </SpotlightCard>
            )
          })}
        </motion.div>

        {/* Agency White-Label Callout Banner */}
        <div className="mt-14 p-6 sm:p-7 rounded-2xl bg-card border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden shadow-xl backdrop-blur-md">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 opacity-80" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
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
            className="px-6 py-3 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-amber-400/25 transition-all shrink-0 cursor-pointer block text-center"
          >
            Agency Partnership →
          </a>
        </div>
      </div>
    </section>
  )
}
