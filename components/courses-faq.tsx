'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle, Sparkles } from 'lucide-react'
import { courseFaqs } from '@/lib/courses-faq-data'


function FaqItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <div className={`border rounded-2xl overflow-hidden bg-background transition-all duration-300 ${isOpen ? 'border-primary/50 shadow-lg shadow-primary/5' : 'border-border hover:border-primary/30'}`}>
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left font-bold text-foreground text-base sm:text-lg focus:outline-none transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-3.5 pr-4">
          <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-primary' : 'text-muted-foreground'}`} />
          <span>{question}</span>
        </span>
        <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${isOpen ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-muted-foreground border-border'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: { height: { duration: 0.35, ease: 'easeOut' }, opacity: { duration: 0.25 } },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { height: { duration: 0.3, ease: 'easeIn' }, opacity: { duration: 0.15 } },
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-border/60 text-muted-foreground text-sm sm:text-base leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function CoursesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-t border-border relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>COMMONLY ASKED QUESTIONS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our IT training programs, admissions, prerequisites, live batch schedules, and placement support.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-4">
          {courseFaqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
