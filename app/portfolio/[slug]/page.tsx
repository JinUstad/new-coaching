import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { getPortfolioProjectBySlug, PORTFOLIO_PROJECTS } from '@/lib/portfolio-data'
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Code,
  Quote,
  Layers,
  PhoneCall,
  Clock,
  Award,
  Gamepad2,
  Trophy,
  Zap,
  CheckCircle,
  ExternalLink,
  Globe
} from 'lucide-react'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({
    slug: p.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const project = getPortfolioProjectBySlug(resolvedParams.slug)

  if (!project) {
    return {
      title: 'Portfolio Project Not Found | DevforDevs',
    }
  }

  return {
    title: `${project.title} | Portfolio Showcase | DevforDevs`,
    description: project.fullDescription || project.description,
    keywords: [
      project.title,
      project.client,
      project.category,
      'DevforDevs Portfolio',
      ...(project.technologies || []),
    ],
  }
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const resolvedParams = await params
  const project = getPortfolioProjectBySlug(resolvedParams.slug)

  if (!project) {
    notFound()
  }

  const siteUrl = 'https://www.devfordevs.in'

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.tagline || project.title,
    description: project.fullDescription || project.description,
    author: {
      '@type': 'Organization',
      name: 'DevForDevs',
      url: siteUrl,
    },
    url: `${siteUrl}/portfolio/${project.slug}`,
    keywords: (project.technologies || []).join(', '),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${siteUrl}/portfolio` },
      { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}/portfolio/${project.slug}` },
    ],
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-gradient-to-b from-primary/10 via-background to-background overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground">
              Client: {project.client}
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Live Production Deployment
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-8">
            {project.tagline || project.description}
          </p>

          {/* LIVE WEBSITE LINK IF AVAILABLE */}
          {project.liveUrl && (
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-xl hover:bg-primary/90 hover:scale-105 transition-all group"
              >
                <Globe className="w-4 h-4 text-emerald-300" />
                <span>Visit Live Website</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-xs text-muted-foreground font-mono">
                {project.liveUrl}
              </span>
            </div>
          )}

          {/* KEY METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-3xl bg-card border border-border shadow-sm mb-8">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-background border border-border/60 text-center">
                <div className="text-3xl font-black text-primary mb-1">{m.value}</div>
                <div className="text-xs font-bold text-foreground mb-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* TECH STACK CHIPS */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/60">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2 flex items-center gap-1">
              <Code className="w-3.5 h-3.5 text-primary" /> Technologies Used:
            </span>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-card border border-border text-xs font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW & FEATURES SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* OVERVIEW */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">PROJECT OVERVIEW</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-4">
              Architecture & Execution Scope
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* FEATURES GRID */}
          {project.features && project.features.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">KEY SYSTEM FEATURES</div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
                Engineered Capabilities & Modules
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-background border border-border hover:border-emerald-500/40 transition-all flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-foreground leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* TESTIMONIAL (IF AVAILABLE) */}
      {project.testimonial && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
          <div className="max-w-4xl mx-auto p-10 rounded-3xl bg-card border border-border text-center relative overflow-hidden">
            <Quote className="w-12 h-12 text-primary/20 mx-auto mb-4" />
            <blockquote className="text-lg sm:text-xl font-medium text-foreground leading-relaxed mb-6 italic">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <div className="font-bold text-foreground text-base">{project.testimonial.author}</div>
            <div className="text-xs text-muted-foreground">
              {project.testimonial.role}, {project.testimonial.company}
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">
              Ready to Build a High-Performance Solution Like This?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              We engineer custom platforms for direct businesses and deliver white-label software for digital agencies worldwide.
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
