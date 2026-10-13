'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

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

    let start = 0
    const end = value
    const duration = 2000 + delay * 100
    const incrementPerMs = end / (duration / 16.67)

    const timer = setInterval(() => {
      start += incrementPerMs
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16.67)

    return () => clearInterval(timer)
  }, [inView, value, delay])

  return (
    <div className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent tracking-tight">
      {count}
      <span className="text-3xl sm:text-4xl">{suffix}</span>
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
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
            <span>PROVEN TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
            Proven Results{' '}
            <span className="bg-gradient-to-r from-blue-600 via-sky-600 to-blue-500 dark:from-blue-400 dark:via-sky-400 dark:to-white bg-clip-text text-transparent">
              By The Numbers
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real impact delivered across client projects, engineering benchmarks, and developer mentorship.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="text-center p-8 rounded-2xl bg-white dark:bg-[#0e1a32] border border-slate-200 dark:border-blue-900/50 hover:border-blue-500/60 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 group relative overflow-hidden"
            >
              <motion.div
                animate={inView ? { scale: [1, 1.05, 1] } : {}}
                transition={{
                  duration: 2,
                  delay: index * 0.2,
                  repeat: Infinity,
                }}
              >
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                  delay={index}
                />
              </motion.div>

              <p className="text-foreground font-semibold mt-4">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
