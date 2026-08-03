import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { getServiceBySlug, ALL_SERVICES_AND_FIXES } from '@/lib/services-data'
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Code,
  ShieldCheck,
  Zap,
  PhoneCall,
  Clock,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Cpu,
  Lock,
  GitBranch,
  Terminal,
  FileCheck2,
  Award
} from 'lucide-react'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return ALL_SERVICES_AND_FIXES.map((item) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const service = getServiceBySlug(resolvedParams.slug)

  if (!service) {
    return {
      title: 'Service Not Found | DevforDevs',
    }
  }

  return {
    title: `${service.title} Services & Engineering Solutions | DevforDevs`,
    description: service.fullDescription || service.description,
    keywords: [
      service.title,
      'DevforDevs Services',
      'Software Engineering',
      'Web Development',
      ...(service.technologies || []),
    ],
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = await params
  const service = getServiceBySlug(resolvedParams.slug)

  if (!service) {
    notFound()
  }

  // Generic & tailored FAQs for the service
  const faqs = [
    {
      q: `How quickly can we start on this ${service.title} project?`,
      a: `We begin with an immediate technical discovery within 24 hours. Emergency engineering fixes are prioritized immediately, while complete projects begin with scoping and architecture design within 2-3 business days.`
    },
    {
      q: `Do we get 100% ownership of the source code and intellectual property?`,
      a: `Yes, absolutely. Upon completion, 100% of all intellectual property, git repositories, documentation, and cloud architecture access are transferred directly to your organization.`
    },
    {
      q: `Will there be any downtime for our live users during updates or deployment?`,
      a: `No. We utilize zero-downtime deployment pipelines, blue-green deployment strategies, and staging environments to test changes thoroughly before cutting over seamlessly to production.`
    },
    {
      q: `What post-launch technical support and maintenance options do you offer?`,
      a: `Every project includes a 30-day post-launch warranty with dedicated bug fixes and performance monitoring. We also provide ongoing SLA-backed maintenance plans for continuous support.`
    }
  ]

  // Workflow steps
  const processSteps = [
    {
      step: '01',
      title: 'Technical Scoping & Audit',
      desc: 'We analyze your project requirements, audit existing codebases, design system architecture, and establish clear technical benchmarks.'
    },
    {
      step: '02',
      title: 'Agile Engineering & Sprints',
      desc: 'Our senior developers write clean, modular TypeScript code with continuous integration and weekly demo progress reviews.'
    },
    {
      step: '03',
      title: 'Testing & Security Audit',
      desc: 'We perform end-to-end functional testing, performance tuning, vulnerability scanning, and cross-browser responsive audits.'
    },
    {
      step: '04',
      title: 'Deployment & Support Handover',
      desc: 'Zero-downtime production rollout, complete repository transfer, technical documentation, and 30-day post-launch support.'
    }
  ]

  const siteUrl = 'https://www.devfordevs.in'

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.fullDescription || service.description,
    provider: {
      '@type': 'Organization',
      name: 'DevForDevs',
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
    },
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title,
      itemListElement: (service.features || []).map((feat, idx) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feat,
        },
      })),
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${siteUrl}/services/${service.slug}` },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      {/* SECTION 1: HERO & STATS BANNER */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-gradient-to-b from-primary/10 via-background to-background overflow-hidden">
        {/* Glow ambient background element */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Services
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {service.category === 'our-services' ? 'Core Service Discipline' : 'Specialized Engineering Fix'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> SLA Guaranteed
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight max-w-4xl">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-8">
            {service.heroTagline || service.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2 text-sm"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+918512889586"
              className="px-6 py-3.5 rounded-xl border border-border hover:border-primary/50 bg-card text-foreground font-medium text-sm flex items-center gap-2 hover:bg-accent transition-all"
            >
              <PhoneCall className="w-4 h-4 text-primary" />
              <span>Book Technical Consultation</span>
            </a>
          </div>

          {/* Key Metrics / Trust Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-card border border-border/70 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-foreground">100% IP Ownership</div>
                <div className="text-[11px] text-muted-foreground">Full Code & Repo Rights</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-foreground">95+ Performance</div>
                <div className="text-[11px] text-muted-foreground">Core Web Vitals Score</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-foreground">Fast Turnaround</div>
                <div className="text-[11px] text-muted-foreground">SLA Backed Delivery</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-foreground">5+ Yrs Experience</div>
                <div className="text-[11px] text-muted-foreground">Production Software</div>
              </div>
            </div>
          </div>

          {/* Tech Stack Chips */}
          {service.technologies && service.technologies.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border/60 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-primary" />
                Tech Stack & Tooling:
              </span>
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: CORE OVERVIEW & FEATURE DEEP DIVE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">TECHNICAL OVERVIEW</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-4">
              Comprehensive Scope & Engineering Architecture
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              {service.fullDescription || service.description}
            </p>
          </div>

          {/* FEATURES GRID */}
          {service.features && service.features.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feat}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Engineered to high industry standards with modular architecture, error resilience, and automated edge validation.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Verified standard</span>
                    <span className="text-primary font-semibold">Included</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: STEP-BY-STEP ENGINEERING PROCESS TIMELINE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">OUR WORKFLOW</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-4">
              Our 4-Phase Delivery Process
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground">
              How we take your project from technical scoping to a high-speed production launch.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processSteps.map((p, idx) => (
              <div
                key={p.step}
                className="p-6 rounded-2xl bg-card border border-border hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 text-4xl font-black text-foreground/5 group-hover:text-emerald-500/10 transition-colors">
                  {p.step}
                </div>
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-sm mb-4">
                    {p.step}
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-border/50 flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>Phase {idx + 1}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DELIVERABLES & BUSINESS IMPACT */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          
          {/* Deliverables Column */}
          <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Tangible Deliverables</h3>
                <p className="text-xs text-muted-foreground">What you receive upon project completion</p>
              </div>
            </div>

            {service.deliverables && service.deliverables.length > 0 ? (
              <ul className="space-y-4">
                {service.deliverables.map((del, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-background border border-border/60">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-foreground leading-snug">{del}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Comprehensive documentation, clean source code repository, and configuration deployment files.</p>
            )}
          </div>

          {/* Business Impact Column */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-transparent border border-primary/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Measurable Business Impact</h3>
                <p className="text-xs text-muted-foreground">Why companies choose DevforDevs</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-background/80 border border-border">
                <div className="text-lg font-bold text-primary mb-1">3x Faster Page Speed & Response</div>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  Optimized rendering algorithms and database queries ensure lightning fast user experiences.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background/80 border border-border">
                <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-1">Zero Technical Debt</div>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  Clean modular TypeScript architecture designed for frictionless future feature additions.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background/80 border border-border">
                <div className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-1">Enterprise Security & Compliance</div>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  Hardened security headers, rate limiting, and token authentication mechanisms built-in.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              GOT QUESTIONS?
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground">
              Everything you need to know about our {service.title} services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 flex items-start gap-3">
                  <span className="text-primary font-bold shrink-0">Q.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: HIGH-CONVERTING CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-background">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 text-white shadow-2xl relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-4">
              START YOUR PROJECT TODAY
            </span>
            
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
              Ready to Accelerate Your {service.title}?
            </h2>
            
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Partner with our senior engineering team to build fast, scalable, and secure production software.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:scale-105 transition-transform text-sm"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+918512889586"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors text-sm"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call: +91 8512889586</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
