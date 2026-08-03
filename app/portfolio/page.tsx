import { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'
import {
  Sparkles,
  ArrowRight,
  Gamepad2,
  Trophy,
  ExternalLink,
  Code,
  CheckCircle2,
  Star,
  Quote,
  ShieldCheck,
  Zap,
  Globe,
  Layers
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Project Portfolio & Work Showcase | DevforDevs',
  description: 'Explore DevforDevs portfolio featuring Xylo Esports tournament platform, SaaS dashboards, mobile apps, e-commerce storefronts, and cloud enterprise systems.',
  keywords: [
    'Xylo Esports Platform',
    'DevforDevs Portfolio',
    'Esports Tournament Software',
    'SaaS Web Applications',
    'React Native Mobile Apps',
    'Web Development Portfolio'
  ],
  alternates: {
    canonical: 'https://www.devfordevs.in/portfolio',
  },
}

export default function PortfolioPage() {
  const xyloProject = PORTFOLIO_PROJECTS.find((p) => p.slug === 'xylo-esports-platform') || PORTFOLIO_PROJECTS[0]
  const otherProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== 'xylo-esports-platform')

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
            OUR FEATURED WORK & PORTFOLIO
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Client Showcase & Production Projects
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
            Explore our work across esports gaming platforms, AI-driven SaaS applications, high-speed e-commerce, and enterprise mobile software.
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

      {/* FLAGSHIP PROJECT SPOTLIGHT: XYLO ESPORTS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-4">
            <Gamepad2 className="w-4 h-4" /> FLAGSHIP ESPORTS PLATFORM
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden group">
            {/* Glow accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />

            <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" /> {xyloProject.category}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    Client: {xyloProject.client}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-snug group-hover:text-purple-300 transition-colors">
                  {xyloProject.title}
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {xyloProject.fullDescription}
                </p>

                {/* METRICS ROW */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                  {xyloProject.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-xl sm:text-2xl font-black text-purple-400">{m.value}</div>
                      <div className="text-[11px] font-semibold text-slate-200">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* FEATURE BULLETS */}
                <div className="space-y-2 pt-1">
                  {xyloProject.features.slice(0, 3).map((f, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {xyloProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/portfolio/${xyloProject.slug}`}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-lg hover:scale-105 transition-all"
                  >
                    <span>Explore Xylo Esports Showcase</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* VISUAL SHOWCASE MOCKUP CARD */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-800/80 border border-slate-700 text-white space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-slate-700">
                  <span className="font-mono text-purple-400 font-bold flex items-center gap-1">
                    <Gamepad2 className="w-4 h-4" /> LIVE TOURNAMENT ENGINE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    ONLINE ACTIVE
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">Bracket Generator</div>
                    <div className="text-sm font-bold text-white flex items-center justify-between">
                      <span>Single & Double Elimination</span>
                      <Zap className="w-4 h-4 text-amber-400" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">Live Scoreboard Sync</div>
                    <div className="text-sm font-bold text-white flex items-center justify-between">
                      <span>WebSockets &lt;30ms Latency</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">Team Roster Engine</div>
                    <div className="text-sm font-bold text-white flex items-center justify-between">
                      <span>50,000+ Gamers Registered</span>
                      <Trophy className="w-4 h-4 text-purple-400" />
                    </div>
                  </div>
                </div>

                {xyloProject.testimonial && (
                  <div className="pt-3 border-t border-slate-700 text-xs text-slate-300 italic leading-relaxed">
                    &ldquo;{xyloProject.testimonial.quote}&rdquo;
                    <div className="not-italic font-bold text-white mt-1 text-[11px]">
                      — {xyloProject.testimonial.author}, {xyloProject.testimonial.company}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADDITIONAL PORTFOLIO PROJECTS GRID */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">MORE PROJECT BUILDS</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                SaaS, Mobile & E-Commerce Portfolio
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
              Each project is crafted to perform with pixel-perfect design, zero latency, and production reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((p) => (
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
                  <span>View Project Details</span>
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
              Have a Similar Project in Mind?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you are a direct business building your own platform, or an agency looking to outsource development for your client, we deliver world-class engineering.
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
