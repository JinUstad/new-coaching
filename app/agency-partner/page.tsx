import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AgencyInquiryForm } from '@/components/agency-inquiry-form'
import {
  ShieldCheck,
  Lock,
  Zap,
  Users,
  Code2,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Globe2,
  Clock,
  FileCheck2,
  Cpu,
  MonitorCheck,
  Server,
  Palette,
  Workflow,
  HelpCircle,
} from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'White-Label Development Partner for Digital & Marketing Agencies | DevForDevs',
  description:
    'DevForDevs is a trusted white-label development partner for digital marketing, SEO, branding, and web design agencies worldwide. Outsource your web, app, and custom software development with 100% NDA protection, flexible engagement models, and zero client poaching.',
  keywords: [
    'White Label Web Development',
    'Agency Outsourcing Partner',
    'White Label Software Development',
    'Offshore Development Team for Agencies',
    'Next.js White Label Development',
    'White Label App Development',
    'Agency Development Partner India',
    'Dedicated Developer for Agencies',
  ],
  alternates: {
    canonical: 'https://www.devfordevs.in/agency-partner',
    languages: {
      'en-US': 'https://www.devfordevs.in/agency-partner',
      'en-GB': 'https://www.devfordevs.in/agency-partner',
      'en-CA': 'https://www.devfordevs.in/agency-partner',
      'en-AU': 'https://www.devfordevs.in/agency-partner',
      'en-IN': 'https://www.devfordevs.in/agency-partner',
      'x-default': 'https://www.devfordevs.in/agency-partner',
    },
  },
  openGraph: {
    title: 'White-Label Development Partner for Digital Agencies | DevForDevs',
    description:
      'You manage the clients. We handle the development behind the scenes. 100% White-Label, NDA-backed engineering partner for agencies.',
    url: 'https://www.devfordevs.in/agency-partner',
    type: 'website',
    siteName: 'DevForDevs',
  },
}

const targetAgencies = [
  'Digital Marketing Agencies',
  'SEO & Performance Agencies',
  'Branding & Creative Agencies',
  'Web Design Studios',
  'IT Consultancies',
  'Freelance Consultants',
]

const howItWorksSteps = [
  {
    step: '01',
    title: 'You Get the Client',
    desc: 'Your agency closes the client deal, manages the high-level strategy, client communication, and creative vision.',
    icon: Users,
  },
  {
    step: '02',
    title: 'Send Us the Requirements',
    desc: 'Share Figma designs, wireframes, user stories, or a simple scope brief with our engineering leads.',
    icon: FileCheck2,
  },
  {
    step: '03',
    title: 'We Estimate & Develop',
    desc: 'We provide fixed estimates and execute cleanly in agile sprints using modern stacks (Next.js, React, Node.js).',
    icon: Code2,
  },
  {
    step: '04',
    title: 'You Review & QA',
    desc: 'We deploy to private staging environments for your team to test, review, and approve before client presentation.',
    icon: MonitorCheck,
  },
  {
    step: '05',
    title: 'Deliver Under Your Brand',
    desc: '100% white-label handover. Clean Git repository, documentation, and zero mention of DevForDevs.',
    icon: ShieldCheck,
  },
]

const whyPartnerPillars = [
  {
    icon: ShieldCheck,
    title: '100% White-Label Delivery',
    desc: 'We operate as your silent development department. All commits, staging links, and deliverables reflect your agency identity.',
  },
  {
    icon: Lock,
    title: 'Strict Client Protection & NDA',
    desc: 'We sign strict mutual NDAs. We will NEVER pitch, approach, or market to your clients. Your client relationships remain 100% yours.',
  },
  {
    icon: Zap,
    title: 'Zero Hiring Overhead',
    desc: 'Avoid the high cost and lengthy risk of full-time hiring, payroll, and benefits. Scale development capacity on demand.',
  },
  {
    icon: Workflow,
    title: 'Flexible Pricing & Engagement',
    desc: 'Choose between fixed-cost project milestones, part-time support, or dedicated full-time senior developers on monthly retainers.',
  },
  {
    icon: Cpu,
    title: 'Modern Tech Stack Expertise',
    desc: 'Senior-level engineering in Next.js 15, React 19, TypeScript, Node.js, Tailwind CSS, PostgreSQL, AI integrations, and mobile apps.',
  },
  {
    icon: TrendingUp,
    title: 'Elastic Development Capacity',
    desc: 'Confidently pitch larger enterprise RFPs and higher-volume contracts knowing you have a reliable production engine behind you.',
  },
]

const agencyServices = [
  {
    icon: Code2,
    title: 'Custom Web Apps & SaaS',
    desc: 'Full-stack web applications built with Next.js, React, Node.js, and Supabase / PostgreSQL with enterprise scalability.',
  },
  {
    icon: Palette,
    title: 'Figma to Pixel-Perfect Code',
    desc: 'Convert complex Figma, Adobe XD, or Sketch designs into clean, responsive, high-performance Tailwind CSS and React code.',
  },
  {
    icon: Server,
    title: 'Backend & Custom APIs',
    desc: 'Scalable REST & GraphQL APIs, microservices, third-party CRM integrations, payment gateways (Stripe, PayPal, Razorpay).',
  },
  {
    icon: Layers,
    title: 'Headless & E-Commerce',
    desc: 'Custom storefronts, Shopify integrations, WooCommerce builds, and modern headless e-commerce architectures.',
  },
  {
    icon: Zap,
    title: 'Speed & Core Web Vitals Optimization',
    desc: 'Refactor bloated codebases to achieve 90+ Google PageSpeed scores, fast loading times, and SEO-friendly architecture.',
  },
  {
    icon: Clock,
    title: 'Maintenance & Retainer SLAs',
    desc: 'Provide ongoing technical maintenance, security updates, bug fixes, and feature upgrades to your agency retainer clients.',
  },
]

const engagementModels = [
  {
    name: 'Project-Based',
    tag: 'Ideal for ad-hoc or fixed-scope projects',
    desc: 'Fixed-cost quotation and agreed timeline based on provided Figma designs or requirement documents.',
    features: [
      'Fixed transparent pricing per milestone',
      'Guaranteed delivery deadlines',
      'Private staging server preview',
      '30-day post-launch bug fixing warranty',
      'Complete Git repository handover',
    ],
    cta: 'Get Project Estimate',
  },
  {
    name: 'Dedicated Developer',
    tag: 'Most Popular for Growing Agencies',
    popular: true,
    desc: 'A dedicated senior full-stack developer working exclusively for your agency 40 hours per week.',
    features: [
      'Direct communication via Slack, Teams, or WhatsApp',
      'Fully integrated into your agency workflow & Jira',
      'Flexible month-to-month engagement',
      'Timezone overlap with UK, USA, UAE & Europe',
      'Zero HR, hardware, or management overhead',
    ],
    cta: 'Hire Dedicated Developer',
  },
  {
    name: 'Dedicated Dev Squad',
    tag: 'For High-Volume & Scaling Agencies',
    desc: 'A complete multi-skilled development squad (Frontend, Backend, UI/UX, and QA lead) tailored to your agency pipeline.',
    features: [
      'Multi-disciplinary team handling simultaneous projects',
      'Dedicated Tech Lead & QA validation',
      'High-velocity sprint execution',
      'Priority SLA support & capacity planning',
      'Custom rate card with bulk agency discount',
    ],
    cta: 'Build Your Squad',
  },
]

const faqs = [
  {
    q: 'How does the white-label partnership work in practice?',
    a: 'We work as an invisible extension of your in-house team. All project deliverables, code repositories, commits, and staging links are branded under your agency or kept neutral. We never interact with your clients unless you explicitly invite us as a technical member of your agency.',
  },
  {
    q: 'Do you sign an NDA (Non-Disclosure Agreement)?',
    a: 'Yes, absolutely. We sign a strict mutual NDA before receiving any project briefs, Figma files, or client information. We legally guarantee complete confidentiality and client protection.',
  },
  {
    q: 'What if our agency already has Figma designs ready?',
    a: 'You can simply share the Figma file with us. We will analyze the components, interactions, and backend requirements to provide a precise turnaround time and transparent milestone estimate.',
  },
  {
    q: 'How do you handle timezones for international agencies?',
    a: 'We are an India-based team operating with flexible overlap hours covering USA, UK, Europe, UAE, Saudi Arabia, Qatar, and Australia. We provide fast async updates via Slack/WhatsApp/Email and live video syncs as needed.',
  },
  {
    q: 'Who owns the intellectual property (IP) and source code?',
    a: 'Your agency retains 100% intellectual property and full ownership of all source code, design assets, and databases upon project completion.',
  },
]

export default function AgencyPartnerPage() {
  const schemaOrgGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.devfordevs.in/agency-partner#webpage',
        url: 'https://www.devfordevs.in/agency-partner',
        name: 'White-Label Development Partner for Digital Agencies | DevForDevs',
        description:
          'White-label development partner for digital marketing, SEO, branding, and web design agencies worldwide. 100% white-label, strict client protection, and flexible offshore engagement models.',
        isPartOf: {
          '@id': 'https://www.devfordevs.in/#website',
        },
      },
      {
        '@type': 'Service',
        '@id': 'https://www.devfordevs.in/agency-partner#service',
        name: 'White-Label Web & Software Development for Agencies',
        provider: {
          '@id': 'https://www.devfordevs.in/#organization',
        },
        serviceType: 'White-Label Software Outsourcing',
        areaServed: [
          'United States',
          'United Kingdom',
          'United Arab Emirates',
          'Saudi Arabia',
          'Qatar',
          'Australia',
          'Germany',
          'Canada',
          'India',
        ],
        description:
          'Reliable white-label engineering and offshore development services for digital agencies with NDA protection and zero client poaching.',
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.devfordevs.in/agency-partner#faq',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.devfordevs.in/agency-partner#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.devfordevs.in',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Agency Partner',
            item: 'https://www.devfordevs.in/agency-partner',
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgGraph) }}
      />

      <main className="min-h-screen bg-background">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-36 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Ambient lighting */}
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-6xl mx-auto text-center relative z-10">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>100% White-Label &bull; NDA Friendly &bull; Zero Client Poaching</span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.15] mb-6 tracking-tight text-balance">
              White-Label Development Partner for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-accent">
                Digital &amp; Marketing Agencies
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
              You manage the clients and drive the strategy.{' '}
              <strong className="text-foreground font-semibold">
                DevForDevs handles the technical development
              </strong>{' '}
              behind the scenes under your brand.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <a
                href="#partnership-form"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-xl font-bold hover:shadow-xl hover:shadow-secondary/20 transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                Discuss a Partnership
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto px-8 py-4 bg-card border border-border hover:border-secondary text-foreground rounded-xl font-semibold transition-all text-base text-center cursor-pointer"
              >
                See How It Works
              </a>
            </div>

            {/* Target Agencies Banner */}
            <div className="pt-6 border-t border-border/60 max-w-4xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Trusted Technical Partner For:
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {targetAgencies.map((agency) => (
                  <span
                    key={agency}
                    className="px-3.5 py-1.5 rounded-full bg-card/90 border border-border/80 text-xs font-semibold text-foreground/90 shadow-sm"
                  >
                    {agency}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Visual Timeline: How It Works */}
        <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border/80">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                <Workflow className="w-3.5 h-3.5" />
                <span>Seamless Collaboration</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                How The Agency Partnership Works
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                A streamlined 5-step workflow designed to make technical execution frictionless for agency owners and project managers.
              </p>
            </div>

            {/* 5-Step Cards Grid */}
            <div className="grid md:grid-cols-5 gap-4 relative">
              {howItWorksSteps.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="p-6 rounded-2xl bg-background border border-border/80 hover:border-secondary/60 hover:shadow-lg transition-all flex flex-col justify-between relative group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-black text-secondary/40 group-hover:text-secondary transition-colors">
                          {item.step}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why Agencies Partner With Us (6 Core Pillars) */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Agency Value Proposition</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                Why Digital Agencies Choose DevForDevs
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                We eliminate technical bottlenecks so your agency can pitch confidently, scale revenue, and maintain pristine client satisfaction.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyPartnerPillars.map((pillar, i) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={i}
                    className="p-7 rounded-3xl bg-card border border-border hover:border-secondary/60 hover:shadow-xl transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 text-secondary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Services Tailored for Agencies */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border/80">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                <Code2 className="w-3.5 h-3.5" />
                <span>Outsourcing Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                Services You Can Outsource To Us
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                From fast marketing landing pages to full-scale SaaS platforms and API microservices.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {agencyServices.map((srv, i) => {
                const Icon = srv.icon
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-background border border-border/80 hover:border-primary/50 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 3 Structured Engagement Models */}
        <section id="engagement-models" className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>Flexible Collaboration</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
                Choose Your Engagement Model
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Transparent and scalable structures designed around how your agency operates.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
              {engagementModels.map((model) => (
                <div
                  key={model.name}
                  className={`p-8 rounded-3xl border flex flex-col justify-between relative transition-all ${
                    model.popular
                      ? 'bg-card border-secondary shadow-2xl ring-2 ring-secondary/40'
                      : 'bg-card/70 border-border hover:border-border/90'
                  }`}
                >
                  {model.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-extrabold uppercase tracking-wider shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                      {model.tag}
                    </div>
                    <h3 className="text-2xl font-extrabold text-foreground mb-3">
                      {model.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                      {model.desc}
                    </p>

                    <div className="space-y-3 mb-8 pt-4 border-t border-border/60">
                      {model.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                          <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#partnership-form"
                    className={`w-full py-3.5 rounded-xl font-bold text-center block text-sm transition-all cursor-pointer ${
                      model.popular
                        ? 'bg-gradient-to-r from-secondary to-primary text-white hover:shadow-lg'
                        : 'bg-background border border-border hover:border-secondary text-foreground'
                    }`}
                  >
                    {model.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Reach & Trust Guarantee */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/60 border-y border-border/80">
          <div className="max-w-6xl mx-auto">
            <div className="p-8 sm:p-12 rounded-3xl bg-background border border-border/80 relative overflow-hidden">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>International Collaboration</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">
                    India-Based Engineering Team Serving Global Agencies
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                    We collaborate with digital agencies, consultancies, and growth studios across the{' '}
                    <strong className="text-foreground">United States, United Kingdom, UAE, Saudi Arabia, Qatar, Europe, and Australia</strong>.
                    Enjoy world-class engineering quality, high-velocity turnarounds, and favorable cost structures without compromising standards.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-3.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">100% IP Handover</div>
                      <div className="text-xs text-muted-foreground">Full Git &amp; asset ownership</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">Timezone Overlap</div>
                      <div className="text-xs text-muted-foreground">Live sync &amp; rapid async updates</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">Strict NDA</div>
                      <div className="text-xs text-muted-foreground">Zero client pitching guaranteed</div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4 text-center lg:text-right">
                  <a
                    href="#partnership-form"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold hover:shadow-lg transition-all text-sm"
                  >
                    Got a Client Project? Let&apos;s Build
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Agency FAQ Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-3">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                Questions Agency Owners Ask Us
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Everything you need to know about our white-label operations and partnership terms.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-secondary/40 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Partnership Inquiry Form Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-t border-border/80">
          <div className="max-w-4xl mx-auto">
            <AgencyInquiryForm />
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
