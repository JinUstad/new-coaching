import { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CASE_STUDIES_DATA } from '@/lib/case-studies-data'
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  CheckCircle2,
  PhoneCall,
  Zap,
  ShieldCheck,
  Quote,
  Briefcase,
  Star,
  ExternalLink,
  ChevronRight,
  Terminal,
  Activity,
  Cpu,
  BarChart3
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Engineering Case Studies & Architectural Breakdown | DevforDevs',
  description: 'Explore real-world software engineering case studies. Discover how DevforDevs builds AI platforms, scalable web apps, high-speed e-commerce systems, and enterprise cloud solutions.',
  keywords: [
    'Software Engineering Case Studies',
    'DevforDevs Case Studies',
    'Next.js Case Study',
    'AI Platform Case Study',
    'Full Stack Client Stories',
    'Web Performance Case Study'
  ],
  alternates: {
    canonical: 'https://www.devfordevs.in/case-studies',
  },
}

export default function CaseStudiesPage() {
  const featuredStudy = CASE_STUDIES_DATA[0]
  const listStudies = CASE_STUDIES_DATA.slice(1)

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-border/60 bg-gradient-to-b from-primary/10 via-background to-background overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            ENGINEERING RESULTS & CASE STUDIES
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Architectural Breakdowns & Real Client Outcomes
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            A deep-dive look inside our production software builds. Discover how we eliminate technical debt, scale backend infrastructure, and deliver verifiable business growth.
          </p>

          {/* Aggregate Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-card/80 border border-border/80 max-w-4xl mx-auto shadow-xl backdrop-blur-md">
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-primary mb-0.5">50+</div>
              <div className="text-xs text-muted-foreground font-semibold">Production Builds</div>
            </div>
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-emerald-500 mb-0.5">99.99%</div>
              <div className="text-xs text-muted-foreground font-semibold">System Availability</div>
            </div>
            <div className="p-3 border-r border-border/40 last:border-r-0">
              <div className="text-3xl font-black text-purple-500 mb-0.5">3.2x</div>
              <div className="text-xs text-muted-foreground font-semibold">Avg Speed Improvement</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-black text-amber-500 mb-0.5">$25M+</div>
              <div className="text-xs text-muted-foreground font-semibold">Client Revenue Powered</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY SPOTLIGHT */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-4">
            <Zap className="w-4 h-4 text-primary" /> FEATURED CASE STUDY SPOTLIGHT
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-card via-background to-card border border-border/80 shadow-2xl relative overflow-hidden group">
            {/* Glow backdrop */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all" />

            <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
                    {featuredStudy.category}
                  </span>
                  <span className="text-xs text-muted-foreground font-semibold">
                    Client: {featuredStudy.client}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground leading-snug group-hover:text-primary transition-colors">
                  {featuredStudy.title}
                </h2>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {featuredStudy.summary}
                </p>

                {/* HIGHLIGHTED METRICS */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-card border border-border/60">
                  {featuredStudy.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-xl sm:text-2xl font-black text-primary">{m.value}</div>
                      <div className="text-[11px] font-semibold text-foreground">{m.label}</div>
                      <div className="text-[10px] text-muted-foreground hidden sm:block">{m.detail}</div>
                    </div>
                  ))}
                </div>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {featuredStudy.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-background border border-border text-xs font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href={`/case-studies/${featuredStudy.slug}`}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-lg hover:scale-105 transition-all"
                  >
                    <span>Read Full Architecture & Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* SIDE SHOWCASE CARD */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 text-white space-y-4 shadow-inner">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-slate-800">
                  <span className="flex items-center gap-1.5 font-mono text-emerald-400">
                    <Terminal className="w-3.5 h-3.5" /> SYSTEM METRICS
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    VERIFIED ROI
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">Turnaround Time</div>
                    <div className="text-lg font-bold text-white flex items-center justify-between">
                      <span>65% Faster Review</span>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">RAG Accuracy Precision</div>
                    <div className="text-lg font-bold text-white flex items-center justify-between">
                      <span>99.4% Verified</span>
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <div className="text-xs text-slate-400 mb-1">Production Scale</div>
                    <div className="text-lg font-bold text-white flex items-center justify-between">
                      <span>100,000+ Records</span>
                      <Activity className="w-4 h-4 text-purple-400" />
                    </div>
                  </div>
                </div>

                {featuredStudy.testimonial && (
                  <div className="pt-3 border-t border-slate-800 text-xs text-slate-300 italic leading-relaxed">
                    &ldquo;{featuredStudy.testimonial.quote}&rdquo;
                    <div className="not-italic font-bold text-white mt-1 text-[11px]">
                      — {featuredStudy.testimonial.author}, {featuredStudy.testimonial.company}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES ARCHITECTURE GRID */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">EXPLORE MORE BUILDS</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                All Case Studies & Architectural Solutions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
              Each project breaks down technical bottlenecks, custom stack choices, and quantifiable outcomes.
            </p>
          </div>

          {/* LIST OF MODERN CASE STUDY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {listStudies.map((cs) => (
              <div
                key={cs.id}
                className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all shadow-sm flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Visual top bar */}
                <div className="w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary mb-6 rounded-full" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-bold uppercase tracking-wider">
                      {cs.category}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold">{cs.date}</span>
                  </div>

                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Client: {cs.client}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                    {cs.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {cs.summary}
                  </p>

                  {/* METRICS BADGES */}
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-background border border-border/60 mb-6">
                    {cs.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-lg font-black text-primary">{m.value}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* TECH CHIPS */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-6">
                    {cs.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-background border border-border text-[11px] font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center justify-between p-3.5 rounded-xl bg-background border border-border/80 group-hover:border-primary/40 group-hover:bg-primary/5 transition-all text-xs font-semibold text-primary"
                >
                  <span>Explore Architecture & Results</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOUNDER & CEO SHOWCASE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-b border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-1 text-amber-500">
            <Star className="w-5 h-5 fill-amber-500" />
            <Star className="w-5 h-5 fill-amber-500" />
            <Star className="w-5 h-5 fill-amber-500" />
            <Star className="w-5 h-5 fill-amber-500" />
            <Star className="w-5 h-5 fill-amber-500" />
          </div>

          <Quote className="w-12 h-12 text-primary/30 mx-auto" />
          
          <blockquote className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed italic max-w-3xl mx-auto">
            &ldquo;At DevforDevs, our mission is to eliminate technical debt, engineer high-availability cloud architecture, and deliver immediate, measurable ROI for every software solution we craft.&rdquo;
          </blockquote>
          
          <div>
            <div className="font-bold text-foreground text-lg">Gul Mohammad</div>
            <div className="text-xs font-medium text-primary uppercase tracking-wider">CEO & Founder, DevforDevs</div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">
              Have a Technical Challenge or Project in Mind?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you are an enterprise scaling internal systems or an agency looking for reliable white-label development, we engineer verifiable outcomes.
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
                <span>Outsource For Your Agency</span>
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
