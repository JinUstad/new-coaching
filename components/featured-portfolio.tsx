'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'
import {
  ExternalLink,
  ArrowRight,
  Globe,
  Smartphone,
} from 'lucide-react'
import { SpotlightCard } from '@/components/spotlight-card'

export function FeaturedPortfolio() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  // Live production sites & flagship in-house products featured on the home page
  const liveProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured && Boolean(p.liveUrl))

  return (
    <section ref={ref} className="py-24 bg-card/40 border-y border-border/80 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-4 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              REAL CLIENT PRODUCTION SITES
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight"
            >
              Featured Client Work &amp;{' '}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                Deployments
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-bold text-sm shadow-md hover:shadow-xl hover:shadow-amber-400/25 transition-all"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* LIVE PRODUCTION SITES & FLAGSHIP APPS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {liveProjects.map((project, idx) => {
            const isFullSpan = liveProjects.length % 2 === 1 && idx === 0
            return (
              <SpotlightCard
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                spotlightColor="rgba(245, 158, 11, 0.14)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className={`p-8 shadow-md hover:shadow-xl hover:shadow-primary/10 transition-all flex flex-col justify-between group ${
                  isFullSpan ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={
                    isFullSpan && project.image
                      ? 'grid md:grid-cols-12 gap-8 items-center relative z-10'
                      : 'space-y-5 relative z-10'
                  }
                >
                  <div className={isFullSpan && project.image ? 'md:col-span-7 space-y-5' : 'space-y-5'}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/25 text-xs font-bold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.appReleaseBadge && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/25">
                            <Smartphone className="w-3 h-3" />
                            {project.appReleaseBadge}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                          </span>
                          LIVE ONLINE
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Client: <span className="text-foreground font-bold">{project.client}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                        <Link href={`/portfolio/${project.slug}`} className="hover:underline underline-offset-4">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-background/80 border border-border/80">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="text-center">
                          <div className="text-sm font-black text-primary">{m.value}</div>
                          <div className="text-[10px] text-muted-foreground font-medium leading-tight">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-background/70 border border-border/80 text-[11px] font-medium text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isFullSpan && project.image && (
                    <div className="md:col-span-5 space-y-3">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="block overflow-hidden rounded-2xl border border-border/80 bg-background shadow-md"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={1024}
                          height={500}
                          className="w-full h-auto object-cover"
                        />
                      </Link>
                      {project.screenshots && project.screenshots.length > 0 && (
                        <div className="grid grid-cols-3 gap-2">
                          {project.screenshots.slice(0, 3).map((shot) => (
                            <Link
                              key={shot.src}
                              href={`/portfolio/${project.slug}`}
                              className="overflow-hidden rounded-xl border border-border/70 bg-background"
                            >
                              <Image
                                src={shot.src}
                                alt={shot.alt}
                                width={360}
                                height={640}
                                className="w-full aspect-[9/16] object-cover"
                              />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-6 mt-6 border-t border-border/80 flex flex-wrap items-center justify-between gap-3 relative z-10">
                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline group-hover:text-amber-400"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    )}
                    {project.appReleaseUrl && (
                      <a
                        href={project.appReleaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-300 hover:underline"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>{project.appReleaseLabel || 'Android App Preview'}</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors ml-auto"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            )
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-card border border-border hover:border-primary/50 text-foreground font-bold text-sm shadow-sm hover:shadow-md hover:text-primary transition-all"
          >
            <span>More Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
