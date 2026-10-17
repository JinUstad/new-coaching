'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Bot,
  Code2,
  Globe,
  Smartphone,
  Wrench,
  Palette,
  Cpu,
  RefreshCw,
  Rocket,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import { OUR_SERVICES, FIXES_BY_AREA } from '@/lib/services-data'

const ICON_MAP: Record<string, React.ElementType> = {
  Bot,
  Code2,
  Globe,
  Smartphone,
  Wrench,
  Palette,
  Cpu,
  RefreshCw,
  Rocket,
}

const ICON_STYLES: Record<string, string> = {
  'artificial-intelligence': 'bg-purple-100 text-purple-600 dark:bg-purple-950/70 dark:text-purple-300',
  'api-development': 'bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300',
  'website-development': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300',
  'application-development': 'bg-orange-100 text-orange-600 dark:bg-orange-950/70 dark:text-orange-300',
  'application-maintenance': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  'ui-ux': 'bg-pink-100 text-pink-600 dark:bg-pink-950/70 dark:text-pink-300',
  'custom-software-services': 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300',
  'migrations-upgrades': 'bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300',
  'startup-mvp-services': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300',
}

interface ServicesDropdownProps {
  onClose?: () => void
}

export function ServicesDropdown({ onClose }: ServicesDropdownProps) {
  return (
    <motion.nav
      role="navigation"
      aria-label="Software Services & Engineering Fixes Navigation"
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-full max-w-5xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100 max-h-[85vh] overflow-y-auto"
    >
      <h2 className="sr-only">DevforDevs Software Services and Technical Engineering Fixes</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
        
        {/* LEFT COLUMN: OUR SERVICES */}
        <div className="p-5 sm:p-6 lg:p-7">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                OUR SERVICES
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                End-to-end software delivery, by discipline.
              </p>
            </div>
            <Link
              href="/services"
              onClick={onClose}
              title="View all software development services"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* OUR SERVICES GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {OUR_SERVICES.map((item) => {
              const IconComp = (item.iconName && ICON_MAP[item.iconName]) ? ICON_MAP[item.iconName] : Sparkles
              const iconStyleClass = ICON_STYLES[item.slug] || 'bg-amber-100 text-amber-600'

              return (
                <Link
                  key={item.id}
                  href={`/services/${item.slug}`}
                  onClick={onClose}
                  title={`${item.title} - ${item.description}`}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-100/90 dark:hover:bg-slate-800/80 transition-all cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconStyleClass} transition-transform group-hover:scale-105 mt-0.5`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors leading-tight block truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-1 block mt-0.5">
                      {item.description}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: FIXES BY AREA */}
        <div className="p-5 sm:p-6 lg:p-7 bg-slate-50/60 dark:bg-slate-900/60">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                FIXES BY AREA
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hire a senior engineer for a specific task.
              </p>
            </div>
            <Link
              href="/services"
              onClick={onClose}
              title="View all engineering fixes"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* FIXES BY AREA GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-3">
            {FIXES_BY_AREA.map((fix) => (
              <Link
                key={fix.id}
                href={`/services/${fix.slug}`}
                onClick={onClose}
                title={`${fix.title} engineering services`}
                className="group flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition-all cursor-pointer min-w-0"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0 group-hover:scale-125 transition-transform"
                  style={{ backgroundColor: fix.color || '#3b82f6' }}
                />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors leading-tight truncate">
                  {fix.title}
                </span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </motion.nav>
  )
}
