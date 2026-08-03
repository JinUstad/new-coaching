export interface ServiceItem {
  id: string
  title: string
  slug: string
  description: string
  iconName?: string
  category: 'our-services' | 'fixes-by-area'
  color?: string
  heroTagline?: string
  fullDescription?: string
  features?: string[]
  deliverables?: string[]
  technologies?: string[]
}

export const OUR_SERVICES: ServiceItem[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    description: 'Custom AI model integration, intelligent automation, and NLP solutions.',
    iconName: 'Bot',
    category: 'our-services',
    heroTagline: 'Supercharge Your Business with Custom AI & Machine Learning Solutions',
    fullDescription: 'We help businesses leverage artificial intelligence to automate workflows, build intelligent conversational agents, process complex unstructured data, and integrate state-of-the-art LLMs (OpenAI, Gemini, Claude, LLaMA) into custom software applications.',
    features: [
      'Custom LLM Integration & Prompt Engineering',
      'Retrieval-Augmented Generation (RAG) Systems',
      'Automated Workflow & Process Automation',
      'Predictive Analytics & Data Modeling',
      'AI-Powered Chatbots & Conversational Interfaces'
    ],
    deliverables: [
      'Production-ready AI API endpoints',
      'Vector Database Setup (Pinecone/Qdrant/Supabase PgVector)',
      'Fine-tuned AI Assistant & Dashboard',
      'Security & Data Privacy Protocols'
    ],
    technologies: ['Python', 'OpenAI API', 'LangChain', 'Next.js', 'PyTorch', 'Supabase Vector']
  },
  {
    id: 'api-dev',
    title: 'API Development',
    slug: 'api-development',
    description: 'High-performance RESTful & GraphQL APIs with secure authentication & webhooks.',
    iconName: 'Code2',
    category: 'our-services',
    heroTagline: 'Scalable, Secure, and Blazing Fast API Architecture',
    fullDescription: 'We design and implement robust, well-documented RESTful and GraphQL APIs. From OAuth2/JWT security to real-time WebSockets and automated rate-limiting, we ensure seamless communication across your backend and client applications.',
    features: [
      'RESTful & GraphQL API Design & Development',
      'JWT, OAuth 2.0 & Role-Based Access Control (RBAC)',
      'Real-Time WebSockets & Server-Sent Events',
      'Comprehensive Swagger/OpenAPI Documentation',
      'Third-party Payment & SaaS Integrations'
    ],
    deliverables: [
      'Fully tested backend microservice or monolithic API',
      'Interactive OpenAPI / Swagger Documentation',
      'Automated Postman Collection',
      'CI/CD Pipeline for zero-downtime deployment'
    ],
    technologies: ['Node.js', 'Express', 'Next.js API Routes', 'PostgreSQL', 'Redis', 'Swagger']
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    slug: 'website-development',
    description: 'Stunning marketing sites, portfolios, and web apps with top-tier performance.',
    iconName: 'Globe',
    category: 'our-services',
    heroTagline: 'Conversion-Driven Websites Engineered for Velocity and Beauty',
    fullDescription: 'We craft high-impact, pixel-perfect websites built with React, Next.js, and Tailwind CSS. Built with modern UI/UX principles, dynamic animations, SEO optimization, and 95+ Core Web Vitals score guaranteed.',
    features: [
      'Custom Next.js & React Frontend Development',
      'Responsive, Mobile-First UI/UX Design',
      'High-Speed Core Web Vitals Optimization',
      'Headless CMS Integration (Sanity, Strapi, Contentful)',
      'SEO-Optimized Metadata & Schema Markup'
    ],
    deliverables: [
      'Complete React/Next.js Codebase',
      'Custom Design System & UI Components',
      'SEO & Performance Optimization Report',
      'Domain & Vercel/AWS Deployment'
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel']
  },
  {
    id: 'app-dev',
    title: 'Application Development',
    slug: 'application-development',
    description: 'Full-featured cross-platform mobile and desktop web applications.',
    iconName: 'Smartphone',
    category: 'our-services',
    heroTagline: 'End-to-End Enterprise Web & Mobile Application Development',
    fullDescription: 'From intuitive user interfaces to scalable cloud backends, we build robust web and mobile software applications tailored specifically to solve complex enterprise problems and boost operational speed.',
    features: [
      'Cross-Platform Mobile Apps (React Native)',
      'Rich Interactive Admin Dashboards & Portals',
      'Real-time Data Synchronization & Offline Storage',
      'End-to-End Security & Data Encryption',
      'Scalable Cloud Infrastructure (AWS / GCP / Supabase)'
    ],
    deliverables: [
      'iOS & Android Mobile Applications',
      'Admin Console & Analytics Dashboard',
      'Cloud Architecture Setup',
      'Maintenance & Support Documentation'
    ],
    technologies: ['React Native', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'AWS']
  },
  {
    id: 'app-maint',
    title: 'Application Maintenance',
    slug: 'application-maintenance',
    description: 'Ongoing updates, bug fixes, performance monitoring, and security patching.',
    iconName: 'Wrench',
    category: 'our-services',
    heroTagline: 'Keep Your Digital Assets Secure, Fast, and Up-To-Date 24/7',
    fullDescription: 'Prevent downtime, eliminate tech debt, and keep software modern. We provide continuous monitoring, dependency upgrades, emergency bug fixes, and feature enhancements for established codebases.',
    features: [
      'Regular Framework & Package Dependency Upgrades',
      '24/7 Server Uptime & Performance Monitoring',
      'Critical Security Audits & Patching',
      'Bug Scrubbing & Codebase Refactoring',
      'SLA-Backed Immediate Technical Support'
    ],
    deliverables: [
      'Monthly Security & Dependency Reports',
      'Dedicated Developer Hours',
      'Automated Health Monitoring Setup',
      'Performance Benchmark Audits'
    ],
    technologies: ['GitHub Actions', 'Sentry', 'Docker', 'Next.js', 'Node.js', 'Vercel']
  },
  {
    id: 'ui-ux',
    title: 'UI / UX',
    slug: 'ui-ux',
    description: 'Intuitive user interfaces, wireframes, and design systems built from scratch.',
    iconName: 'Palette',
    category: 'our-services',
    heroTagline: 'User-Centric Design Systems That Wow & Convert',
    fullDescription: 'We create visually stunning, accessible, and user-friendly digital experiences. Our design process spans user research, wireframing, high-fidelity Figma mockups, interactive prototypes, and modular design systems.',
    features: [
      'User Research & Information Architecture',
      'High-Fidelity Figma Prototypes & UI Kits',
      'Design Tokens & Component Libraries',
      'Micro-Animations & Interactive States',
      'Accessibility (WCAG 2.1 Compliance)'
    ],
    deliverables: [
      'Complete Figma Master File & Components',
      'Interactive Clickable Prototype',
      'Design System Guidelines Document',
      'Developer Handoff Specifications'
    ],
    technologies: ['Figma', 'Framer', 'Design Systems', 'Tailwind CSS', 'Lucide Icons']
  },
  {
    id: 'custom-sw',
    title: 'Custom Software Services',
    slug: 'custom-software-services',
    description: 'Bespoke enterprise software tailored precisely to your operational workflow.',
    iconName: 'Cpu',
    category: 'our-services',
    heroTagline: 'Tailor-Made Software Systems Designed for Your Unique Business Model',
    fullDescription: 'Off-the-shelf software rarely meets specific company workflows. We build custom SaaS platforms, internal management systems, inventory systems, and automated tools from the ground up.',
    features: [
      'Tailored ERP, CRM & Internal Operations Portals',
      'Complex Data Processing & Automation Pipelines',
      'Multi-Tenant SaaS Architecture',
      'Legacy Data Migration & Synchronization',
      'Strict Role & Permission Governance'
    ],
    deliverables: [
      'Custom Web Platform Codebase',
      'Cloud Architecture Infrastructure',
      'Role & Permissions Module',
      'Staff Training & User Manuals'
    ],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis', 'Docker']
  },
  {
    id: 'migrations',
    title: 'Migrations & Upgrades',
    slug: 'migrations-upgrades',
    description: 'Seamless cloud migration, stack updates, and legacy system modernization.',
    iconName: 'RefreshCw',
    category: 'our-services',
    heroTagline: 'Zero-Downtime System Upgrades & Modern Tech Stack Migrations',
    fullDescription: 'Transition your legacy PHP, WordPress, or monolithic applications to modern Next.js, React, and serverless cloud architectures with zero data loss and minimal downtime.',
    features: [
      'Monolith to Serverless / Microservices Refactoring',
      'Database Schema Migration & Data Cleansing',
      'Page Speed & Core Web Vitals Overhaul',
      'Zero-Downtime Cutover Execution',
      'Backwards Compatibility Verification'
    ],
    deliverables: [
      'Migrated Modern Codebase',
      'Database Migration Scripts & Verification Logs',
      'Deployment & Cutover Strategy Plan',
      'Post-Migration Performance Audit'
    ],
    technologies: ['Next.js App Router', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vercel']
  },
  {
    id: 'startup-mvp',
    title: 'Startup & MVP Services',
    slug: 'startup-mvp-services',
    description: 'Rapid prototyping and fast-track MVP development to get to market in weeks.',
    iconName: 'Rocket',
    category: 'our-services',
    heroTagline: 'Turn Your Idea into a Launch-Ready Product in Under 4 Weeks',
    fullDescription: 'Speed to market is key for startups. We partner with founders to define core feature sets, build lean MVPs, integrate billing/analytics, and launch fast without compromising code quality.',
    features: [
      'Rapid Product Scoping & Wireframing',
      'Full Stack MVP Development in Weeks',
      'Payment Gateway Integration (Stripe/Razorpay)',
      'User Authentication & Analytics Tracking',
      'Investor-Ready Pitch Demo Build'
    ],
    deliverables: [
      'Production-Ready MVP App',
      'Stripe / Razorpay Billing Setup',
      'User Analytics & Funnel Tracking',
      'Ownership of 100% IP Codebase'
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Supabase', 'Stripe', 'Vercel', 'PostHog']
  }
]

export const FIXES_BY_AREA: ServiceItem[] = [
  {
    id: 'fix-perf',
    title: 'Performance Engineering',
    slug: 'performance-engineering',
    description: 'Audit & fix slow page loads, memory leaks, high TTFB, and bad Web Vitals.',
    category: 'fixes-by-area',
    color: '#f59e0b',
    heroTagline: 'Eliminate Speed Bottlenecks & Achieve 95+ Lighthouse Scores',
    fullDescription: 'Slow loading times cost sales and hurt SEO rankings. We analyze bundle sizes, server render latency, memory leaks, unoptimized assets, and critical rendering paths to supercharge your web app.',
    features: [
      'Core Web Vitals Diagnosis (LCP, INP, CLS)',
      'JavaScript Bundle Splitting & Tree Shaking',
      'Database Query Optimization & Indexing',
      'Image & Media Compression Pipelines',
      'CDN & Server-Side Caching Strategies'
    ],
    deliverables: [
      'Before & After Lighthouse Performance Audit',
      'Optimized Front-end Code Pull Request',
      'Server Caching & Asset Configuration',
      'Speed Monitoring Dashboard Setup'
    ],
    technologies: ['Lighthouse', 'Next.js Analytics', 'Web Vitals', 'Redis', 'Vercel Speed Insights']
  },
  {
    id: 'fix-react',
    title: 'React Engineering',
    slug: 'react-engineering',
    description: 'Fix unexpected re-renders, complex state bugs, custom hook glitches, and memory issues.',
    category: 'fixes-by-area',
    color: '#06b6d4',
    heroTagline: 'Expert React Troubleshooting & High-Efficiency Component Engineering',
    fullDescription: 'Struggling with lagging React components, prop drilling spaghetti, or tricky hook dependencies? We overhaul state management, eliminate unnecessary re-renders, and refactor React code to modern standards.',
    features: [
      'React Re-render Audit (React Profiler)',
      'Zustand / Redux / Context State Refactoring',
      'Custom React Hook Optimization',
      'Strict Mode & Async Race Condition Fixes',
      'TypeScript Integration & Strict Type Safety'
    ],
    deliverables: [
      'Refactored Clean Component Library',
      'Fixed React Hook Dependency Arrays',
      'Optimized Context & State Management',
      'TypeScript Definition Enhancements'
    ],
    technologies: ['React 19', 'TypeScript', 'Zustand', 'React Query / TanStack', 'React Profiler']
  },
  {
    id: 'fix-nextjs',
    title: 'Next.js Engineering',
    slug: 'nextjs-engineering',
    description: 'App Router migration, hydration errors, server action bugs, and ISR cache fixes.',
    category: 'fixes-by-area',
    color: '#0f172a',
    heroTagline: 'Master Next.js App Router, SSR, Hydration & Server Actions',
    fullDescription: 'Solve complex Next.js challenges including hydration mismatch errors, dynamic route caching issues, server action failures, and Pages to App Router migration bugs.',
    features: [
      'Pages Router to App Router Seamless Migration',
      'Hydration Error Resolution & Suspense Boundaries',
      'Server Actions & Route Handlers Engineering',
      'Incremental Static Regeneration (ISR) Caching Fixes',
      'Middleware & Edge Runtime Optimization'
    ],
    deliverables: [
      'Cleaned App Router Directory Structure',
      'Hydration-Safe UI Component Architecture',
      'Configured Revalidation & Caching Logic',
      'Vercel Deployment Verification'
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel']
  },
  {
    id: 'fix-frontend',
    title: 'Frontend Engineering',
    slug: 'frontend-engineering',
    description: 'Cross-browser CSS bugs, responsive layout flaws, overflow glitches, and HTML errors.',
    category: 'fixes-by-area',
    color: '#3b82f6',
    heroTagline: 'Pixel-Perfect CSS, Responsive Fixes & Dynamic Micro-Animations',
    fullDescription: 'Fix broken layouts across mobile devices, safari compatibility bugs, z-index overlaps, alignment issues, and unresponsive elements to deliver a flawless user experience.',
    features: [
      'Mobile & Tablet Responsive Layout Fixes',
      'Cross-Browser & Safari Render Glitch Fixes',
      'CSS Flexbox & Grid Overhaul',
      'Framer Motion & CSS Animation Tuning',
      'WCAG Color Contrast & Accessibility Fixes'
    ],
    deliverables: [
      'Fully Responsive Cross-Browser Layout',
      'Clean Tailwind CSS / Custom CSS Code',
      'Cross-Device Visual Testing Proof',
      'Accessibility Audit Sheet'
    ],
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'BrowserStack']
  },
  {
    id: 'fix-tech-seo',
    title: 'Technical SEO',
    slug: 'technical-seo',
    description: 'Fix Google indexing errors, broken sitemaps, canonical tags, and structured data.',
    category: 'fixes-by-area',
    color: '#10b981',
    heroTagline: 'Resolve Search Console Errors & Boost Organic Rankings',
    fullDescription: 'We diagnose and resolve critical Google Search Console errors, broken canonical tags, duplicate content issues, missing JSON-LD schema markup, and crawling bottlenecks.',
    features: [
      'Google Search Console Coverage & Indexing Fixes',
      'Automated XML Sitemap & Robots.txt Config',
      'JSON-LD Structured Data Schema Integration',
      'Dynamic OpenGraph & Twitter Social Meta Tags',
      'Canonical URL & 301 Redirect Architecture'
    ],
    deliverables: [
      'Valid JSON-LD Rich Snippet Verification',
      'Clean Dynamic Sitemap Generator',
      'Search Console Re-indexing Submission',
      'SEO Audit & Ranking Roadmap'
    ],
    technologies: ['Next.js Metadata API', 'Schema.org', 'Google Search Console', 'Ahrefs']
  },
  {
    id: 'fix-backend-devops',
    title: 'Backend & DevOps',
    slug: 'backend-devops',
    description: 'Slow SQL queries, server crashes, CI/CD pipeline issues, and API timeout fixes.',
    category: 'fixes-by-area',
    color: '#8b5cf6',
    heroTagline: 'High-Availability Backend Architecture & CI/CD Automation',
    fullDescription: 'Fix backend bottlenecks, unoptimized database queries, memory overflows, broken deployments, and Docker/Kubernetes container configuration bugs.',
    features: [
      'PostgreSQL / MongoDB Query & Indexing Fixes',
      'Node.js Event Loop Unblocking & Crash Audits',
      'GitHub Actions & CI/CD Pipeline Repair',
      'Docker Containerization & Environment Setup',
      'Redis Caching & Session Storage Repair'
    ],
    deliverables: [
      'Optimized Database Indexes & Queries',
      'Automated Build & Deploy Pipeline',
      'Containerized Environment Config Files',
      'Server Logs & Monitoring Integration'
    ],
    technologies: ['Node.js', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Redis', 'AWS']
  },
  {
    id: 'fix-redesign',
    title: 'Website Redesign',
    slug: 'website-redesign',
    description: 'Modernize outdated UI, improve user conversion flow, and upgrade styling.',
    category: 'fixes-by-area',
    color: '#ec4899',
    heroTagline: 'Transform Outdated UI into Modern, Premium Digital Interfaces',
    fullDescription: 'Breathe new life into legacy websites with vibrant, modern typography, glassmorphism UI elements, smooth micro-interactions, and high-converting page structures.',
    features: [
      'Complete Visual Identity & Layout Overhaul',
      'Modern Dark/Light Theme Implementation',
      'Conversion-Focused Hero & CTA Sections',
      'Interactive Micro-Animations & Motion Design',
      'Mobile UI Polish & Touch-Friendly Navigation'
    ],
    deliverables: [
      'Brand New Visual Interface Code',
      'High-Converting Landing Page Layout',
      'Responsive Mobile & Desktop UI',
      'Asset Optimization Package'
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Figma']
  },
  {
    id: 'fix-ai-chatbots',
    title: 'AI & Chatbots',
    slug: 'ai-chatbots',
    description: 'Integrate intelligent chatbots, fix hallucination bugs, and streamline prompts.',
    category: 'fixes-by-area',
    color: '#a855f7',
    heroTagline: 'Custom Knowledge-Base AI Chatbots & Assistant Integrations',
    fullDescription: 'Embed intelligent custom trained AI chatbots into your website that answer customer queries based on your business documentation with extreme accuracy.',
    features: [
      'Knowledge Base Retrieval-Augmented Generation (RAG)',
      'Custom Streaming Chat UI with Markdown & Code formatting',
      'Context Memory & Conversation State Management',
      'Fallback Routing & Human Handoff Triggers',
      'Rate-Limiting & Token Cost Management'
    ],
    deliverables: [
      'Embeddable Responsive AI Chatbot Widget',
      'Vector Database Ingestion Script',
      'Configured System Prompts',
      'Analytics & Chat Log Console'
    ],
    technologies: ['OpenAI', 'Gemini API', 'Supabase Vector', 'Tailwind CSS', 'Next.js']
  },
  {
    id: 'fix-migration-modernisation',
    title: 'Migration & Modernisation',
    slug: 'migration-modernisation',
    description: 'Upgrade outdated framework versions, migrate databases, and clean legacy code.',
    category: 'fixes-by-area',
    color: '#0284c7',
    heroTagline: 'Modernize Monolithic Legacy Stack into High-Speed Modern Tech',
    fullDescription: 'Eliminate security vulnerabilities and slowness by updating legacy codebases to Next.js 16, React 19, TypeScript, and modern serverless database infrastructure.',
    features: [
      'Legacy Framework Version Upgrades',
      'Type-Safe TypeScript Migration',
      'Database Engine & Schema Migration',
      'Deprecated API Replacement',
      'Zero-Downtime Deployment Cutover'
    ],
    deliverables: [
      'Modernized Codebase Repository',
      'Migrated Database with Full Integrity',
      'Automated Test Verification Scripts',
      'Documentation & Tech Stack Guide'
    ],
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma / Supabase', 'Vercel']
  },
  {
    id: 'fix-payments-checkout',
    title: 'Payments & Checkout',
    slug: 'payments-checkout',
    description: 'Fix Stripe/Razorpay webhook failures, subscription bugs, and currency issues.',
    category: 'fixes-by-area',
    color: '#10b981',
    heroTagline: 'Seamless, Secure & Bug-Free Payment Checkout Experiences',
    fullDescription: 'Fix failing payment webhooks, subscription renewal bugs, cart calculation errors, and multi-currency checkout issues to maximize successful revenue conversion.',
    features: [
      'Stripe & Razorpay Webhook Reliability Setup',
      'Subscription Tier & Upgrades Management',
      'Failed Payment & Invoice Retry Flow Repair',
      'Multi-Currency & Tax Calculation Config',
      'PCI-Compliant Secure Checkout Workflows'
    ],
    deliverables: [
      'Reliable Payment Gateway Integration Code',
      'Tested Webhook Handler & Logging System',
      'User Subscription & Billing Dashboard UI',
      'Payment Test Suite Verification'
    ],
    technologies: ['Stripe API', 'Razorpay SDK', 'Next.js Server Actions', 'Webhooks', 'Supabase']
  },
  {
    id: 'fix-seo-growth',
    title: 'SEO & Growth',
    slug: 'seo-growth',
    description: 'Fix keyword cannibalization, speed penalties, and dynamic metadata generation.',
    category: 'fixes-by-area',
    color: '#14b8a6',
    heroTagline: 'Drive Sustained Organic Search Traffic & User Engagement',
    fullDescription: 'Engineered SEO fixes that help your web pages outrank competitors. We configure dynamic metadata, sitemaps, structured schema, and page load enhancements.',
    features: [
      'Dynamic OpenGraph & Twitter Meta Image Generation',
      'Canonical URL Standardization',
      'Internal Linking Architecture Optimization',
      'Content Structure & Heading Hierarchy Cleanup',
      'Mobile Indexing Optimization'
    ],
    deliverables: [
      'Dynamic Metadata Routing System',
      'Automated Social Share Preview Engine',
      'SEO Content & Tagging Guidelines',
      'Rank Tracking Verification'
    ],
    technologies: ['Next.js Metadata', 'OG Image Generation', 'Google Search Console', 'Ahrefs']
  },
  {
    id: 'fix-build-automate',
    title: 'Build & Automate',
    slug: 'build-automate',
    description: 'Automate repetitive workflows, build scrapers, and fix broken build scripts.',
    category: 'fixes-by-area',
    color: '#f97316',
    heroTagline: 'Automate Manual Tasks & Streamline Development Pipelines',
    fullDescription: 'Save hours of manual effort by automating custom data collection, email notifications, report generation, and multi-step business process workflows.',
    features: [
      'Custom Web Scraping & Data Extraction Tools',
      'Automated Email & SMS Notification Triggers',
      'Scheduled Cron Jobs & Background Workers',
      'Third-party Webhook & Zapier/Make Integrations',
      'NPM Build Script & Webpack/Vite Troubleshooting'
    ],
    deliverables: [
      'Automated Script / Worker Tooling',
      'Configured Cron Schedule Jobs',
      'Error Alerts & Notification Integration',
      'Execution Documentation'
    ],
    technologies: ['Node.js', 'Playwright / Puppeteer', 'Vercel Cron', 'Resend / Nodemailer']
  },
  {
    id: 'fix-mobile-app',
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Fix React Native & Flutter bugs, push notification failures, and store rejected builds.',
    category: 'fixes-by-area',
    color: '#2563eb',
    heroTagline: 'Polished Mobile Apps with Native Smoothness & High Performance',
    fullDescription: 'Fix mobile crash bugs, layout overflows across screen sizes, slow state updates, iOS/Android permission glitches, and App Store / Google Play submission rejections.',
    features: [
      'React Native & Expo Crash Debugging',
      'Push Notification (FCM / APNs) Repair',
      'App Store & Play Store Compliance Fixes',
      'Smooth Touch Gesture & Animation Tuning',
      'Offline Storage & State Sync Repair'
    ],
    deliverables: [
      'Clean Mobile App Project Build',
      'Configured Push Notification Setup',
      'Store Deployment Readiness Check',
      'Bug Scrub & Performance Report'
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'iOS / Android']
  },
  {
    id: 'fix-ai-llm-engineering',
    title: 'AI Development & LLM Engineering',
    slug: 'ai-development-llm',
    description: 'Fine-tune open source LLMs, optimize vector database queries, and reduce API latency.',
    category: 'fixes-by-area',
    color: '#7c3aed',
    heroTagline: 'Advanced LLM Architecture, Prompt Optimization & Vector Database Tuning',
    fullDescription: 'Fix slow response times in AI apps, reduce API cost overhead through prompt optimization, build robust fallback systems, and store high-dimensional embeddings effectively.',
    features: [
      'LLM Prompt Engineering & Token Reduction',
      'Vector Database Index Tuning (Supabase PgVector, Pinecone)',
      'Multi-Model Fallback & Latency Optimization',
      'AI Output Validation & Guardrails Integration',
      'Streaming Response (SSER) UI Components'
    ],
    deliverables: [
      'Optimized LLM Prompt Pipeline',
      'Configured Guardrails & Validation Scripts',
      'High-Speed Streaming Chat UI Code',
      'Cost & Usage Monitoring Setup'
    ],
    technologies: ['OpenAI', 'Gemini API', 'LangChain', 'Pinecone', 'Supabase Vector', 'TypeScript']
  }
]

export const ALL_SERVICES_AND_FIXES: ServiceItem[] = [
  ...OUR_SERVICES,
  ...FIXES_BY_AREA
]

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES_AND_FIXES.find((s) => s.slug === slug)
}
