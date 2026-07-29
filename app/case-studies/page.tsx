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
  Briefcase
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies & Client Success Stories | DevforDevs',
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
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-gradient-to-b from-primary/10 via-background to-background overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            PROVEN ENGINEERING RESULTS
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Engineering Success Stories & Case Studies
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
            A look inside our real-world software projects. Discover how we solve complex technical bottlenecks, accelerate speed to market, and deliver measurable business ROI.
          </p>

          {/* Aggregate Impact Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-card border border-border/80 max-w-4xl mx-auto shadow-sm">
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">50+</div>
              <div className="text-xs text-muted-foreground font-medium">Projects Delivered</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mb-1">99.99%</div>
              <div className="text-xs text-muted-foreground font-medium">Average Uptime</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400 mb-1">3.2x</div>
              <div className="text-xs text-muted-foreground font-medium">Avg Speed Improvement</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 mb-1">$25M+</div>
              <div className="text-xs text-muted-foreground font-medium">Client Revenue Powered</div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border/60">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">FEATURED PROJECTS</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                In-Depth Technical Case Studies
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
              Each case study details the client challenge, custom software solution, and verified metrics achieved.
            </p>
          </div>

          {/* GRID OF CASE STUDY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES_DATA.map((cs) => (
              <div
                key={cs.id}
                className="p-8 rounded-3xl bg-background border border-border hover:border-primary/50 transition-all shadow-sm flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-bold uppercase tracking-wider">
                      {cs.category}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">{cs.date}</span>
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
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-card border border-border/60 mb-6">
                    {cs.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-lg font-black text-primary">{m.value}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* TECH CHIPS */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-6">
                    {cs.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-card border border-border text-[11px] font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {cs.technologies.length > 4 && (
                      <span className="text-[11px] text-muted-foreground font-medium pl-1">
                        +{cs.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center justify-between p-3.5 rounded-xl bg-card border border-border/80 group-hover:border-primary/40 group-hover:bg-primary/5 transition-all text-xs font-semibold text-primary"
                >
                  <span>Read Full Case Study & Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CLIENT TESTIMONIAL HIGHLIGHT */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-primary/30 mx-auto mb-6" />
          <blockquote className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed mb-6 italic">
            &ldquo;DevforDevs is the rare software partner that delivers speed, enterprise-grade architecture, and immediate business ROI. They built our entire platform from scratch with incredible precision.&rdquo;
          </blockquote>
          <div className="font-bold text-foreground text-base">Dr. Marcus Vance</div>
          <div className="text-xs text-muted-foreground">Chief Technology Officer, HealthTech Solutions USA</div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">
              Have a Technical Project in Mind?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Let&apos;s build your next high-performance web platform or resolve your critical software bottlenecks.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:scale-105 transition-transform text-sm"
              >
                <span>Start Your Project</span>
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
