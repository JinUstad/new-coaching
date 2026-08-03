import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { getCaseStudyBySlug, CASE_STUDIES_DATA } from '@/lib/case-studies-data'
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
  Award
} from 'lucide-react'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return CASE_STUDIES_DATA.map((cs) => ({
    slug: cs.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const cs = getCaseStudyBySlug(resolvedParams.slug)

  if (!cs) {
    return {
      title: 'Case Study Not Found | DevforDevs',
    }
  }

  return {
    title: `${cs.title} | Case Study | DevforDevs`,
    description: cs.summary,
    keywords: [
      cs.title,
      cs.client,
      cs.category,
      'DevforDevs Case Study',
      ...(cs.technologies || []),
    ],
  }
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const resolvedParams = await params
  const cs = getCaseStudyBySlug(resolvedParams.slug)

  if (!cs) {
    notFound()
  }

  const siteUrl = 'https://www.devfordevs.in'

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: cs.summary,
    author: {
      '@type': 'Organization',
      name: 'DevForDevs',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'DevForDevs',
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo-image.jpg` },
    },
    mainEntityOfPage: `${siteUrl}/case-studies/${cs.slug}`,
    keywords: (cs.technologies || []).join(', '),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${siteUrl}/case-studies` },
      { '@type': 'ListItem', position: 3, name: cs.title, item: `${siteUrl}/case-studies/${cs.slug}` },
    ],
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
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
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {cs.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-card border border-border text-xs font-semibold text-foreground">
              Client: {cs.client}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            {cs.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-10">
            {cs.summary}
          </p>

          {/* KEY METRICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-3xl bg-card border border-border shadow-sm mb-8">
            {cs.metrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-background border border-border/60 text-center">
                <div className="text-3xl font-black text-primary mb-1">{m.value}</div>
                <div className="text-xs font-bold text-foreground mb-0.5">{m.label}</div>
                <div className="text-[11px] text-muted-foreground">{m.detail}</div>
              </div>
            ))}
          </div>

          {/* TECH STACK CHIPS */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/60">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2 flex items-center gap-1">
              <Code className="w-3.5 h-3.5 text-primary" /> Technologies Used:
            </span>
            {cs.technologies.map((tech) => (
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

      {/* CHALLENGE & SOLUTION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* CHALLENGE */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">01. THE CHALLENGE</div>
              <h2 className="text-2xl font-extrabold text-foreground">Initial Bottlenecks & Pain Points</h2>
              <div className="w-16 h-1 bg-amber-500 rounded-full mt-3" />
            </div>
            <div className="md:col-span-2 p-8 rounded-3xl bg-background border border-border leading-relaxed text-muted-foreground text-base sm:text-lg">
              {cs.challenge}
            </div>
          </div>

          {/* SOLUTION */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-500 mb-2">02. THE SOLUTION</div>
              <h2 className="text-2xl font-extrabold text-foreground">Engineering Strategy & Implementation</h2>
              <div className="w-16 h-1 bg-emerald-500 rounded-full mt-3" />
            </div>
            <div className="md:col-span-2 p-8 rounded-3xl bg-background border border-border leading-relaxed text-muted-foreground text-base sm:text-lg">
              {cs.solution}
            </div>
          </div>

          {/* VERIFIED RESULTS */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">03. VERIFIED RESULTS</div>
              <h2 className="text-2xl font-extrabold text-foreground">Quantifiable ROI & Outcome</h2>
              <div className="w-16 h-1 bg-primary rounded-full mt-3" />
            </div>
            <div className="md:col-span-2 space-y-4">
              {cs.results.map((res, i) => (
                <div key={i} className="p-5 rounded-2xl bg-background border border-border flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-semibold text-foreground leading-snug">{res}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIAL (IF AVAILABLE) */}
      {cs.testimonial && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
          <div className="max-w-4xl mx-auto p-10 rounded-3xl bg-card border border-border text-center relative overflow-hidden">
            <Quote className="w-12 h-12 text-primary/20 mx-auto mb-4" />
            <blockquote className="text-lg sm:text-xl font-medium text-foreground leading-relaxed mb-6 italic">
              &ldquo;{cs.testimonial.quote}&rdquo;
            </blockquote>
            <div className="font-bold text-foreground text-base">{cs.testimonial.author}</div>
            <div className="text-xs text-muted-foreground">
              {cs.testimonial.role}, {cs.testimonial.company}
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">
              Want Similar Results For Your Business or Agency?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              We engineer custom software platforms for direct companies and provide full white-label development for digital agencies.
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
