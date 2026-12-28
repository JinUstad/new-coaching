import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'
import {
  Sparkles,
  ArrowRight,
  Trophy,
  ExternalLink,
  CheckCircle2,
  Globe,
  Smartphone,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Project Portfolio & Live Production Showcase | DevforDevs',
  description: 'Explore live websites and mobile applications engineered by DevforDevs: RantWala Space Rental Marketplace, MeraElegant (Elegant Public School), PuzzleWala Kids Learning App, Xylo Esports, Livique Space Interior, Heaven Home E-Commerce, and Kamka Safety.',
  keywords: [
    'RantWala Space Rental App',
    'RentWala Marketplace',
    'MeraElegant Elegant Public School App',
    'PuzzleWala Kids Learning App',
    'Xylo Esports Platform',
    'Livique Space Interior Design',
    'Heaven Home Furniture',
    'Kamka Safety Evacuation',
    'DevforDevs Portfolio',
    'Production Web Applications',
    'Next.js Client Projects',
    'Web Development Portfolio'
  ],
  alternates: {
    canonical: 'https://www.devfordevs.in/portfolio',
  },
}

export default function PortfolioPage() {
  const liveProjects = PORTFOLIO_PROJECTS.filter((p) => Boolean(p.liveUrl))
  const capabilityProjects = PORTFOLIO_PROJECTS.filter((p) => !p.liveUrl)

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-border/60 bg-gradient-to-b from-primary/10 via-background to-background overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider mb-6">
            <Trophy className="w-3.5 h-3.5" />
            LIVE CLIENT SHOWCASE & PRODUCTION PORTFOLIO
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Live Production Websites & Custom Platforms
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
            Explore verified live client websites designed and engineered by DevforDevs — spanning esports tournament engines, luxury interior architecture portals, high-conversion e-commerce storefronts, and industrial safety technologies.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-card/80 border border-border/80 max-w-4xl mx-auto shadow-xl backdrop-blur-md">
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-primary mb-0.5">100k+</div>
              <div className="text-xs text-muted-foreground font-semibold">Active End-Users</div>
            </div>
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-emerald-500 mb-0.5">1,200+</div>
              <div className="text-xs text-muted-foreground font-semibold">Tournaments Hosted</div>
            </div>
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-purple-500 mb-0.5">&lt;30ms</div>
              <div className="text-xs text-muted-foreground font-semibold">Real-Time Sync Latency</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-black text-amber-500 mb-0.5">100%</div>
              <div className="text-xs text-muted-foreground font-semibold">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE CLIENT PRODUCTION WEBSITES SHOWCASE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                VERIFIED LIVE CLIENT WEBSITES
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Featured Live Client Deployments
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
              Click &ldquo;Visit Live Website&rdquo; to test each live production platform directly in your browser.
            </p>
          </div>

          {/* GRID FOR LIVE PRODUCTION WEBSITES & PRODUCTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {liveProjects.map((project, idx) => {
              const isFeaturedSplit = liveProjects.length % 2 === 1 && idx === 0 && Boolean(project.image)
              return (
              <div
                key={project.id}
                className={`p-8 sm:p-10 rounded-3xl bg-card border border-border/80 hover:border-primary/50 transition-all shadow-lg flex flex-col justify-between group relative overflow-hidden ${
                  isFeaturedSplit ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Subtle gradient accent in corner */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all pointer-events-none" />

                <div className={isFeaturedSplit ? 'grid lg:grid-cols-12 gap-8 items-start relative z-10' : 'space-y-6 relative z-10'}>
                  <div className={isFeaturedSplit ? 'lg:col-span-7 space-y-6' : 'space-y-6'}>
                  {/* Top Bar with Category & Live indicator */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.appReleaseBadge && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-300 text-xs font-bold">
                          <Smartphone className="w-3.5 h-3.5" />
                          {project.appReleaseBadge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        LIVE PRODUCTION SITE
                      </span>
                    </div>
                  </div>

                  {/* Client name and title */}
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Client: <span className="text-foreground font-bold">{project.client}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground group-hover:text-primary transition-colors leading-tight mb-2">
                      <Link href={`/portfolio/${project.slug}`} className="hover:underline underline-offset-4">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-primary/90 italic mb-4">
                      &ldquo;{project.tagline}&rdquo;
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-background border border-border/60 shadow-inner">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="text-center">
                        <div className="text-base sm:text-lg font-black text-primary">{m.value}</div>
                        <div className="text-[10px] sm:text-[11px] text-muted-foreground font-semibold leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Key Features */}
                  <div className="space-y-2 pt-1">
                    {project.features.slice(0, 3).map((f, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-background border border-border text-[11px] font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Testimonial Quote if present */}
                  {project.testimonial && (
                    <div className="p-4 rounded-2xl bg-background/80 border border-border/60 text-xs text-muted-foreground italic leading-relaxed">
                      &ldquo;{project.testimonial.quote}&rdquo;
                      <div className="not-italic font-bold text-foreground mt-1.5 text-[11px]">
                        — {project.testimonial.author}, {project.testimonial.company}
                      </div>
                    </div>
                  )}
                  </div>

                  {isFeaturedSplit && project.image && (
                    <div className="lg:col-span-5 space-y-3">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="block overflow-hidden rounded-2xl border border-border bg-background shadow-md"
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
                        <div className="grid grid-cols-3 gap-2.5">
                          {project.screenshots.slice(0, 3).map((shot) => (
                            <Link
                              key={shot.src}
                              href={`/portfolio/${project.slug}`}
                              className="overflow-hidden rounded-xl border border-border bg-background"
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

                {/* Dual Action Buttons */}
                <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center gap-3 relative z-10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-md hover:bg-primary/90 hover:scale-105 transition-all"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  )}
                  {project.appReleaseUrl && (
                    <a
                      href={project.appReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-300 font-bold text-xs hover:bg-amber-500/20 transition-all"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{project.appReleaseLabel || 'Android App Preview'}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  )}

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-background border border-border/80 hover:border-primary/50 text-foreground font-semibold text-xs shadow-sm hover:text-primary transition-all ml-auto"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ADDITIONAL CAPABILITIES & ENTERPRISE SYSTEMS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">SYSTEM ARCHITECTURE & SAAS</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                SaaS, Mobile Apps & Enterprise Platforms
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
              Engineered for high throughput, sub-second latency, and scalable multi-tenant deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {capabilityProjects.map((p) => (
              <div
                key={p.id}
                className="p-7 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all shadow-sm flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-bold uppercase tracking-wider">
                      {p.category}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold">{p.date}</span>
                  </div>

                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Client: {p.client}
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-6">
                    {p.description}
                  </p>

                  {/* METRICS BADGES */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-background border border-border/60 mb-6">
                    {p.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-sm sm:text-base font-extrabold text-primary">{m.value}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* TECH CHIPS */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-6">
                    {p.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-background border border-border text-[11px] font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/portfolio/${p.slug}`}
                  className="inline-flex items-center justify-between p-3 rounded-xl bg-background border border-border/80 group-hover:border-primary/40 group-hover:bg-primary/5 transition-all text-xs font-semibold text-primary"
                >
                  <span>View System Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">
              Ready to Launch Your Project With Us?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you need a high-conversion business website, e-commerce storefront, gaming engine, or white-label development for your agency clients — we deliver fast, scalable code.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-bold shadow-lg hover:shadow-primary/20 hover:scale-105 transition-all text-sm"
              >
                <span>Start Direct Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/agency-partner"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-bold shadow-lg hover:opacity-95 hover:scale-105 transition-all text-sm"
              >
                <span>Agency White-Label Outsourcing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

