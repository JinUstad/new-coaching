'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight, Sparkles, MessageCircle, CheckCircle2, ShieldCheck } from 'lucide-react'

export function CoursesCta() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-primary/15 via-secondary/15 to-accent/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative p-10 sm:p-16 rounded-3xl bg-card border border-primary/30 flex flex-col items-center text-center shadow-2xl hover:border-primary/50 transition-all overflow-hidden"
        >
          {/* Top highlight badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ADMISSIONS OPEN FOR NEXT COHORT</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4 leading-tight tracking-tight max-w-3xl">
            Ready to Build Your Career in Full-Stack Web Development?
          </h2>

          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mb-8 leading-relaxed">
            Reserve your seat today. Get direct 1-on-1 mentorship, build production-ready SaaS projects, and accelerate your software engineering career with DevForDevs.
          </p>

          {/* Value Checklist */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10 text-xs sm:text-sm font-semibold text-foreground/90">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              <span>Small Batches (Limited Seats)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
              <span>100% Practical Live Coding</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Job & Interview Preparation</span>
            </div>
          </div>

          {/* Action Button Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link href="/contact" className="w-full sm:w-auto">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/25 hover:bg-primary/90 transition-all cursor-pointer text-sm sm:text-base"
              >
                <span>Request Syllabus & Free Counseling</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </Link>

            <a
              href="https://wa.me/919999999999?text=Hello%20DevForDevs,%20I%20want%20to%20know%20more%20about%20your%20IT%20Training%20Courses!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <div className="w-full sm:w-auto px-8 py-4 bg-card border border-border hover:border-emerald-500/50 text-foreground hover:text-emerald-400 font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm sm:text-base shadow-sm">
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span>Chat on WhatsApp</span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
