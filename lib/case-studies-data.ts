export interface CaseStudy {
  id: string
  slug: string
  title: string
  client: string
  category: 'AI & Machine Learning' | 'Full Stack & Cloud' | 'Enterprise Applications' | 'Performance & SEO' | 'Mobile Apps'
  summary: string
  challenge: string
  solution: string
  results: string[]
  metrics: { label: string; value: string; detail: string }[]
  technologies: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
    company: string
  }
  featured?: boolean
  date: string
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: 'cs-ai-health',
    slug: 'ai-driven-healthcare-diagnostic-platform',
    title: 'AI-Driven Diagnostic Platform for Healthcare Workflows',
    client: 'HealthTech Solutions Inc. (USA)',
    category: 'AI & Machine Learning',
    featured: true,
    date: '2026',
    summary: 'Engineered a secure AI assistant integrating LLaMA-3 & OpenAI RAG pipelines to process medical unstructured data, reducing diagnosis document review times by 65%.',
    challenge: 'HealthTech Solutions was overwhelmed by manual processing of unstructured patient medical records and lab reports. Doctors spent hours cross-referencing patient history, creating bottlenecks in care delivery and increasing burnout.',
    solution: 'We architected a HIPAA-compliant Retrieval-Augmented Generation (RAG) platform using Next.js 15, Python, and Supabase PgVector. The system ingests electronic health records, indexes them into high-dimensional vector space, and provides accurate context-aware insights to medical practitioners via a real-time streaming UI.',
    results: [
      '65% reduction in patient case document review turnaround times.',
      '99.4% retrieval precision on medical terminology & clinical data.',
      'Over 100,000 patient records securely processed in production with zero downtime.'
    ],
    metrics: [
      { label: 'Review Speedup', value: '65%', detail: 'Faster document analysis' },
      { label: 'AI Accuracy Rate', value: '99.4%', detail: 'Precision on clinical RAG' },
      { label: 'Patient Records', value: '100k+', detail: 'Processed securely' }
    ],
    technologies: ['Next.js 15', 'Python', 'LangChain', 'Supabase Vector', 'OpenAI API', 'Tailwind CSS'],
    testimonial: {
      quote: 'DevforDevs delivered a state-of-the-art AI solution that radically streamlined our clinical document review workflow. Their engineering precision and speed are unmatched.',
      author: 'Dr. Marcus Vance',
      role: 'Chief Technology Officer',
      company: 'HealthTech Solutions'
    }
  },
  {
    id: 'cs-fintech-saas',
    slug: 'fintech-multi-tenant-saas-platform',
    title: 'High-Scale FinTech Multi-Tenant Payment Platform',
    client: 'PayPulse Global',
    category: 'Full Stack & Cloud',
    featured: true,
    date: '2026',
    summary: 'Refactored a legacy monolithic backend into a serverless Next.js architecture handling $10M+ monthly transactions with 99.99% uptime.',
    challenge: 'PayPulse Global experienced severe API latency spikes during peak transaction hours. Their legacy PHP monolith caused frequent checkout drop-offs, database deadlocks, and slow loading times.',
    solution: 'We completely redesigned their tech stack into a modern Next.js App Router frontend paired with Node.js microservices, PostgreSQL query indexing, and Redis distributed caching. We implemented idempotent Stripe/Razorpay webhook handlers to guarantee transaction consistency.',
    results: [
      'Achieved 3.2x faster page response speeds and under 150ms checkout latency.',
      'Sustained 99.99% operational uptime across peak trading events.',
      'Increased user checkout conversion rate by 40% within the first month post-launch.'
    ],
    metrics: [
      { label: 'Checkout Speed', value: '3.2x', detail: 'Faster response times' },
      { label: 'System Uptime', value: '99.99%', detail: 'High availability SLA' },
      { label: 'Conversion Boost', value: '+40%', detail: 'Higher successful checkouts' }
    ],
    technologies: ['Next.js 15', 'Node.js', 'PostgreSQL', 'Stripe API', 'Redis', 'Docker'],
    testimonial: {
      quote: 'The transformation engineered by DevforDevs eliminated our downtime entirely. Our platform now effortlessly processes millions of dollars in payments without a single hitch.',
      author: 'Elena Rostova',
      role: 'VP of Engineering',
      company: 'PayPulse Global'
    }
  },
  {
    id: 'cs-school-erp',
    slug: 'smart-school-erp-system',
    title: 'Cloud School ERP Platform for Educational Networks',
    client: 'EduNexus Academy Network',
    category: 'Enterprise Applications',
    featured: true,
    date: '2026',
    summary: 'Built an end-to-end multi-school management system for 15,000+ active students, automating fee collections, attendance, and exam grading.',
    challenge: 'EduNexus operated 12 physical branches with fragmented offline software. Staff spent hundreds of hours manually matching bank fee receipts, recording attendance on paper, and sending paper report cards.',
    solution: 'We built a custom Cloud ERP platform using React, Express, and MongoDB. Features included role-based access control (Admins, Teachers, Parents, Students), automated WhatsApp notifications for fee reminders, online payment integration, and real-time grade analytics.',
    results: [
      'Unified 12 school branches into a centralized cloud dashboard.',
      'Automated 85% of administrative tasks, saving 120+ staff hours weekly.',
      'Achieved a 99.8% on-time fee collection rate via integrated SMS/WhatsApp payment links.'
    ],
    metrics: [
      { label: 'Active Students', value: '15,000+', detail: 'Across 12 campuses' },
      { label: 'Admin Automation', value: '85%', detail: 'Tasks automated' },
      { label: 'Fee Collection', value: '99.8%', detail: 'On-time collection rate' }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay SDK', 'Tailwind CSS'],
    testimonial: {
      quote: 'DevforDevs transformed how our entire network operates. Parents love the instant portal access and our admin staff saved hundreds of hours every month.',
      author: 'Rajesh Sharma',
      role: 'Director of Education',
      company: 'EduNexus Academies'
    }
  },
  {
    id: 'cs-speed-seo',
    slug: 'ecommerce-speed-web-vitals-overhaul',
    title: 'E-Commerce Speed & Technical SEO Overhaul',
    client: 'Velox Apparel & Goods',
    category: 'Performance & SEO',
    featured: false,
    date: '2026',
    summary: 'Boosted mobile Google Lighthouse score from 32 to 98, driving a 52% surge in organic Google search traffic and 28% lower cart drop-off.',
    challenge: 'Velox Apparel suffered from slow mobile page load times (over 6.5 seconds LCP), unoptimized image bundles, and indexing errors in Google Search Console that penalized their search rankings.',
    solution: 'We performed a deep technical audit, refactored their frontend to Next.js App Router, implemented dynamic AVIF/WebP image optimization, added structured JSON-LD schema tags, and eliminated render-blocking scripts.',
    results: [
      'Mobile Lighthouse performance score increased from 32/100 to 98/100.',
      '52% increase in organic search traffic within 60 days of re-indexing.',
      'Reduced Largest Contentful Paint (LCP) from 6.5s to 0.9s.'
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '98/100', detail: 'Up from 32/100' },
      { label: 'Organic Traffic', value: '+52%', detail: 'Search engine growth' },
      { label: 'Page LCP Speed', value: '0.9s', detail: 'Sub-second load time' }
    ],
    technologies: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
    testimonial: {
      quote: 'Our sales skyrocketed after DevforDevs fixed our page speed and SEO. The site loads instantly on phones now and our Google traffic has never been higher.',
      author: 'Sophia Chen',
      role: 'Head of Growth',
      company: 'Velox Apparel'
    }
  },
  {
    id: 'cs-mobile-logistics',
    slug: 'cross-platform-fleet-logistics-tracker',
    title: 'Real-Time Cross-Platform Fleet Logistics App',
    client: 'LogiMove Logistics',
    category: 'Mobile Apps',
    featured: false,
    date: '2026',
    summary: 'Created a React Native mobile app with real-time GPS tracking, automated dispatch routing, and offline data sync for 500+ delivery vehicles.',
    challenge: 'LogiMove struggled with delayed package deliveries and lack of visibility into driver locations. Drivers operated in low-connectivity areas where traditional tracking apps crashed.',
    solution: 'We built a cross-platform React Native app with SQLite offline caching, background GPS pinging, and WebSockets live map tracking for dispatch controllers.',
    results: [
      'Successfully deployed to 500+ active delivery drivers across iOS and Android.',
      'Reduced fuel consumption and route delays by 22% via optimized routing.',
      'Achieved sub-50ms real-time map location updates.'
    ],
    metrics: [
      { label: 'Active Drivers', value: '500+', detail: 'Daily active fleet' },
      { label: 'Route Efficiency', value: '+22%', detail: 'Fuel & time savings' },
      { label: 'GPS Ping Latency', value: '<50ms', detail: 'Real-time sync' }
    ],
    technologies: ['React Native', 'Expo', 'Firebase', 'Node.js', 'Google Maps API'],
    testimonial: {
      quote: 'DevforDevs built an insanely reliable app that never crashes even in low network areas. Our logistics operations run 20% faster today.',
      author: 'Vikramaditya Rao',
      role: 'Operations Director',
      company: 'LogiMove Logistics'
    }
  }
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES_DATA.find((cs) => cs.slug === slug)
}
