'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { SpotlightCard } from '@/components/spotlight-card'

interface Stat {
  label: string
  value: number
  suffix: string
}

const stats: Stat[] = [
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Students Trained', value: 25, suffix: '+' },
  { label: 'Years Experience', value: 5, suffix: '+' },
  { label: 'Happy Clients', value: 10, suffix: '+' },
]

function AnimatedCounter({
  value,
  suffix,
  inView,
  delay,
}: {
  value: number
  suffix: string
  inView: boolean
  delay: number
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) {
      setCount(0)
      return
    }

    let frameId: number
    const startTime = performance.now() + delay * 100
    const duration = 1200

    const step = (currentTime: number) => {
      if (currentTime < startTime) {
        frameId = requestAnimationFrame(step)
        return
      }
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [inView, value, delay])

  return (
    <div className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent tracking-tight">
      {count}
      <span className="text-3xl sm:text-4xl text-amber-400">{suffix}</span>
    </div>
  )
}

export function Statistics() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  return (
    <section
      id="stats"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-card/30 border-t border-border/80"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span>PROVEN TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight text-foreground">
            Proven Results{' '}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
              By The Numbers
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary/40 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real impact delivered across client projects, engineering benchmarks, and developer mentorship.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <SpotlightCard
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              spotlightColor="rgba(245, 158, 11, 0.14)"
              borderColor="rgba(245, 158, 11, 0.35)"
              className="text-center p-8 shadow-md hover:shadow-xl hover:shadow-primary/10 group"
            >
              <div>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                  delay={index}
                />
              </div>

              <p className="text-foreground font-semibold mt-4 group-hover:text-primary transition-colors">
                {stat.label}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
