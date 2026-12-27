export type ProjectCategory =
  | 'Esports & Gaming'
  | 'Interior & Architecture'
  | 'E-Commerce & Retail'
  | 'Industrial & Safety Tech'
  | 'SaaS & Cloud'
  | 'Mobile Apps'
  | 'Enterprise Systems'

export interface ProjectScreenshot {
  src: string
  alt: string
  label: string
}

export interface PortfolioProject {
  id: string
  slug: string
  title: string
  client: string
  category: ProjectCategory
  description: string
  fullDescription: string
  tagline: string
  image?: string
  screenshots?: ProjectScreenshot[]
  liveUrl?: string
  appReleaseUrl?: string
  appReleaseBadge?: string
  githubUrl?: string
  date: string
  featured?: boolean
  metrics: { label: string; value: string }[]
  features: string[]
  technologies: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
    company: string
  }
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'rantwala',
    slug: 'rantwala-space-rental-platform',
    title: 'RantWala - Map-First Space Rental Marketplace & Android App',
    client: 'RantWala (In-House Product)',
    category: 'Mobile Apps',
    tagline: 'Discover and rent parking, offices, shops, storage, rooms & event spaces by the hour, day, week, or month',
    featured: true,
    date: '2026',
    image: '/images/projects/rantwala/feature-graphic-1024x500.png',
    liveUrl: 'https://rantwala.in',
    appReleaseUrl: 'https://rantwala.in/download',
    appReleaseBadge: 'Android Closed Testing · Play Store Coming Soon',
    description: 'A full-stack PropTech marketplace unifying an Expo React Native Android app, a Next.js SEO web platform, a Supabase PostgreSQL backend, and a TOTP-protected Admin Panel for discovering and booking spaces nearby.',
    fullDescription: 'RantWala (package com.devfordevs.rentwala) is an end-to-end spatial rental marketplace engineered by DevforDevs. Renters browse real-time interactive maps with custom pricing pins across seven categories — parking spots, garages, shops, offices, storage units, rooms, and event spaces — with flexible hourly, daily, weekly, and monthly durations. The ecosystem combines an Expo React Native Android application featuring MSG91 phone OTP, Google OAuth, real-time owner-renter chat, push notifications, and global NetInfo offline recovery with a Next.js marketing portal at rantwala.in and a hardened Next.js Admin Panel protected by TOTP AAL2 multi-factor authentication.',
    metrics: [
      { label: 'Product Surface', value: 'App · Web · Admin' },
      { label: 'Space Categories', value: '7 Types' },
      { label: 'Flexible Durations', value: 'Hour to Month' }
    ],
    features: [
      'Interactive Map Discovery with Custom Price Markers & Duration Filters',
      'Seven Rental Categories: Parking, Garages, Shops, Offices, Storage, Rooms & Event Spaces',
      'Phone OTP (MSG91) & Google OAuth Sign-In with Supabase Row Level Security',
      'Real-Time Renter-Owner Messaging & Background Push Notifications',
      'Global NetInfo Offline Resilience, Request Recovery & Light/Dark Mode',
      'Hardened Next.js Admin Panel with Mandatory Google Authenticator TOTP MFA & Leads Module'
    ],
    technologies: ['React Native (Expo)', 'Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Google Maps SDK', 'Tailwind CSS'],
    screenshots: [
      {
        src: '/images/projects/rantwala/screenshot-01-explore.png',
        alt: 'RantWala interactive map screen with live purple rental price markers',
        label: 'Explore Map'
      },
      {
        src: '/images/projects/rantwala/screenshot-02-search.png',
        alt: 'RantWala location search with rental category and duration filters',
        label: 'Search & Filters'
      },
      {
        src: '/images/projects/rantwala/screenshot-03-rental-details.png',
        alt: 'RantWala rental listing details screen with availability and owner contact',
        label: 'Rental Details'
      },
      {
        src: '/images/projects/rantwala/screenshot-04-my-rents.png',
        alt: 'RantWala My Rents dashboard managing active bookings and listings',
        label: 'My Rents'
      },
      {
        src: '/images/projects/rantwala/screenshot-05-chats.png',
        alt: 'RantWala real-time in-app messaging between renters and space owners',
        label: 'Real-Time Chats'
      },
      {
        src: '/images/projects/rantwala/screenshot-06-settings.png',
        alt: 'RantWala profile and light/dark theme settings screen',
        label: 'Profile & Settings'
      }
    ]
  },
  {
    id: 'xylo-esports',
    slug: 'xylo-esports-platform',
    title: 'Xylo Esports - India\'s BGMI Tournament & Competitive Gaming Platform',
    client: 'Xylo Esports',
    category: 'Esports & Gaming',
    tagline: 'Real-time tournament engine, automated room lobbies & cash prize distribution',
    featured: true,
    date: '2026',
    liveUrl: 'https://www.xyloesports.in/',
    description: 'India\'s premier competitive gaming and esports tournament platform built for BGMI solo, duo, and squad championship series with automated score calculation and instant payouts.',
    fullDescription: 'Xylo Esports is a high-octane gaming tournament portal engineered for professional BGMI scrims and mega tournaments. Developed with Next.js 15, WebSockets, Supabase, and custom tactical UI, it powers frictionless registration, automated room ID and password distribution 15 minutes before matches, instant result compilation, and real-time player leaderboards.',
    metrics: [
      { label: 'Active Gamers', value: '50,000+' },
      { label: 'Tournaments Hosted', value: '1,200+' },
      { label: 'Live Sync Latency', value: '<30ms' }
    ],
    features: [
      'Solo, Duo & TDM Squad Tournament Registrations',
      'Automated Room ID & Password Dispatch System',
      'Fast Anti-Cheat Verification & Live Result Calculation',
      'Instant Cash Prize Wallet & Payout Gateways',
      'Dark-Mode Tactical Military UI with Audio Ambience Control'
    ],
    technologies: ['Next.js 15', 'TypeScript', 'WebSockets', 'Tailwind CSS', 'Framer Motion', 'Supabase'],
    testimonial: {
      quote: 'DevforDevs built Xylo Esports into one of India\'s smoothest competitive BGMI tournament engines. Gamers love the dark tactical design and sub-second lobby updates.',
      author: 'Aman "Vortex" Verma',
      role: 'Founder & Tournament Director',
      company: 'Xylo Esports'
    }
  },
  {
    id: 'livique-space',
    slug: 'livique-space-interior-design',
    title: 'Livique Space - Luxury Interior Design & Architectural Solutions',
    client: 'Livique Space Interior Design',
    category: 'Interior & Architecture',
    tagline: 'Modern modular kitchen, luxury living, UPVC & architectural spaces',
    featured: true,
    date: '2026',
    liveUrl: 'https://www.liviquespace.in/',
    description: 'A modern, high-conversion digital showcase and lead generation portal for a premier interior design studio specializing in luxury kitchens, modular living spaces, UPVC, and architectural aluminum systems.',
    fullDescription: 'Livique Space is a bespoke interior design studio transforming residences and commercial spaces since 1991. DevforDevs developed a sophisticated, high-performance web experience featuring interactive service galleries (Kitchen, Living Room, Bedroom, Bathroom, Office, UPVC & Aluminium Door Windows), real-time WhatsApp & Call lead capture, dynamic process milestones, and smooth scroll animations.',
    metrics: [
      { label: 'Design Projects Done', value: '48+' },
      { label: 'Experience in Industry', value: '7+ Years' },
      { label: 'Client Satisfaction', value: '100%' }
    ],
    features: [
      'Interactive Multi-Category Interior Design Showcase (Kitchen, Living, UPVC, Aluminium)',
      'Dynamic Hero Carousel with High-Resolution Architectural Renders',
      'Instant WhatsApp & Direct Call Quote Booking Funnel',
      'Step-by-Step 4-Stage Work Process Timeline (Consultation to Reveal)',
      'SEO Optimized with Google Local Business Integration for Greater Noida & NCR'
    ],
    technologies: ['Next.js 15', 'Tailwind CSS', 'AOS Animations', 'TypeScript', 'Responsive Design', 'SEO Schema'],
    testimonial: {
      quote: 'DevforDevs designed and developed a stunning web portal for Livique Space. Our clients constantly compliment the elegance and our digital inquiry rate doubled within weeks.',
      author: 'Puneet Vaid',
      role: 'Founder & Chief Architect',
      company: 'Livique Space'
    }
  },
  {
    id: 'heaven-home',
    slug: 'heaven-home-luxury-decor',
    title: 'Heaven Home - Premium Furniture & Kitchen Essentials E-Commerce',
    client: 'Heaven Home',
    category: 'E-Commerce & Retail',
    tagline: 'Handcrafted furniture, modern kitchen sets & luxury home decor store',
    featured: true,
    date: '2026',
    liveUrl: 'https://www.heavenhome.in/',
    description: 'A luxury e-commerce platform and online catalog for handcrafted furniture, modern lounge chairs, kitchen essentials, and artisanal wall decor.',
    fullDescription: 'Heaven Home brings luxury living to homes with timeless handcrafted furniture and curated kitchen essentials. DevforDevs engineered a seamless e-commerce experience with an interactive shopping bag, wishlist manager, dynamic product filtering, categorized collections (Premium Lounge, Modern Kitchen Set, Elegant Wall Decor), newsletter automation, and social commerce integration.',
    metrics: [
      { label: 'Product Catalog', value: '500+ Items' },
      { label: 'Lighthouse Performance', value: '98/100' },
      { label: 'Conversion Uplift', value: '+42%' }
    ],
    features: [
      'Full E-Commerce Catalog & Instant Search / Category Filters',
      'Dynamic Product Wishlist & Interactive Cart State Management',
      'High-Resolution Image Galleries & Multi-Variant Product Pickers',
      'Mobile-First PWA Support & Service Worker Offline Caching',
      'Direct Instagram & Social Storefront Funneling'
    ],
    technologies: ['Next.js 15', 'React 19', 'Tailwind CSS', 'PWA / ServiceWorker', 'TypeScript', 'Lucide Icons'],
    testimonial: {
      quote: 'DevforDevs crafted an e-commerce storefront for Heaven Home that matches our brand\'s luxury aesthetic. Smooth shopping, fast load speeds, and great mobile responsiveness.',
      author: 'Rajat Sharma',
      role: 'Managing Director',
      company: 'Heaven Home'
    }
  },
  {
    id: 'kamka-safety',
    slug: 'kamka-safety-high-rise-evacuation',
    title: 'Kamka Safety - High-Rise Emergency Landing Device & Evacuation Kit',
    client: 'Kamka Safety',
    category: 'Industrial & Safety Tech',
    tagline: 'Certified high-rise fire & disaster evacuation bag for Floors 3 to 50',
    featured: true,
    date: '2026',
    liveUrl: 'https://www.kamkasafety.in/',
    description: 'An authoritative product showcase and emergency equipment ordering platform for certified high-rise emergency landing devices, descent calculators, and safety guides.',
    fullDescription: 'Kamka Safety manufactures life-saving emergency evacuation systems for high-rise buildings (Floor 3 to 50) supporting evacuee loads up to 150 KG with mechanical speed regulation (3 to 5 ft/s). DevforDevs engineered an industrial dark-themed website complete with interactive 10-photo product showcases, descent velocity calculation tools, 4-step evacuation manuals, emergency call floating hotlines, and WhatsApp ordering.',
    metrics: [
      { label: 'Building Floor Range', value: 'Floor 3 to 50' },
      { label: 'Weight Capacity', value: 'Up to 150 KG' },
      { label: 'Controlled Descent', value: '3–5 ft/sec' }
    ],
    features: [
      'High-Rise Descent Speed Calculator & Technical Spec Matrix',
      '10-Photo High-Resolution Product Showcase & Carabiner Inspection Slider',
      '4-Step Illustrated High-Rise Evacuation Safety Manual',
      'Emergency Floating Dialers (+91 99900 26562) & WhatsApp Audit Inquiries',
      'Interactive Emergency FAQ & Video Demo Integration'
    ],
    technologies: ['Next.js 15', 'Tailwind CSS', 'TypeScript', 'Framer Motion', 'Lucide Icons', 'PWA'],
    testimonial: {
      quote: 'The website built by DevforDevs explains our high-rise life-saving product with precision and authority. Inquiries from builders, high-rise societies, and safety managers have skyrocketed.',
      author: 'Kamka Safety Team',
      role: 'Director of Safety Operations',
      company: 'Kamka Safety'
    }
  },
  {
    id: 'devflow-saas',
    slug: 'devflow-saas-analytics-workspace',
    title: 'DevFlow - Developer Analytics & Code Intelligence SaaS',
    client: 'DevFlow Inc.',
    category: 'SaaS & Cloud',
    tagline: 'AI-driven code quality metrics and team velocity analytics',
    featured: false,
    date: '2026',
    description: 'A cloud SaaS platform for engineering leaders to monitor GitHub pull request speed, code review bottlenecks, and AI-assisted bug detection in real-time.',
    fullDescription: 'DevFlow integrates with GitHub, GitLab, and Jira to give CTOs and engineering managers actionable insights into team velocity, code churn, and test coverage metrics.',
    metrics: [
      { label: 'Codebase Scanned', value: '10M+ Lines' },
      { label: 'Review Speedup', value: '45%' },
      { label: 'SaaS Organizations', value: '300+' }
    ],
    features: [
      'GitHub & GitLab Webhook Integration',
      'AI Code Churn & Velocity Analytics',
      'Automated Pull Request Review Insights',
      'Custom Slack & Discord Alert Webhooks'
    ],
    technologies: ['Next.js 15', 'Python', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'Vercel']
  },
  {
    id: 'pulsehealth-portal',
    slug: 'pulsehealth-telemedicine-app',
    title: 'PulseHealth - Digital Prescription & Telemedicine App',
    client: 'PulseHealth Medical Network',
    category: 'Mobile Apps',
    tagline: 'HIPAA-compliant video consultations and digital health portal',
    featured: false,
    date: '2026',
    description: 'A cross-platform iOS and Android mobile app connecting patients with certified specialists for HD video consultations, digital prescriptions, and lab report tracking.',
    fullDescription: 'PulseHealth simplifies healthcare by providing instant WebRTC video calls, end-to-end encrypted medical record storage, and automated medicine delivery reminders.',
    metrics: [
      { label: 'Consultations Done', value: '80,000+' },
      { label: 'Patient Rating', value: '4.9/5' },
      { label: 'HIPAA Compliance', value: '100%' }
    ],
    features: [
      'WebRTC Encrypted HD Video Consultations',
      'Digital E-Prescription Generator & PDF Export',
      'Integrated Pharmacy Order Dispatch',
      'Automated Push Notifications & Reminders'
    ],
    technologies: ['React Native', 'Expo', 'WebRTC', 'Node.js', 'PostgreSQL', 'Firebase']
  },
  {
    id: 'luxecart-ecommerce',
    slug: 'luxecart-luxury-fashion-storefront',
    title: 'LuxeCart - High-Speed Headless E-Commerce Storefront',
    client: 'LuxeCart Fashion Group',
    category: 'E-Commerce & Retail',
    tagline: 'Sub-second headless e-commerce experience with 3D product previews',
    featured: false,
    date: '2026',
    description: 'A ultra-fast headless storefront built with Next.js App Router and Shopify Storefront API, featuring interactive 3D product viewers and 1-click checkout.',
    fullDescription: 'LuxeCart delivers a premium luxury shopping experience with instant page transitions, dynamic currency conversion, and 99/100 Google Lighthouse mobile speed scores.',
    metrics: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Conversion Boost', value: '+34%' },
      { label: 'Page Load Speed', value: '0.7s' }
    ],
    features: [
      'Headless Shopify Storefront API Integration',
      'Interactive Three.js 3D Product Previews',
      'Multi-Currency & Automatic Location Detection',
      'Stripe & Apple Pay 1-Click Checkout'
    ],
    technologies: ['Next.js 15', 'Shopify API', 'Three.js', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 'omnicrm-enterprise',
    slug: 'omnicrm-enterprise-sales-platform',
    title: 'OmniCRM - Multi-Channel Sales Pipeline Platform',
    client: 'OmniGlobal Systems',
    category: 'Enterprise Systems',
    tagline: 'Unified customer sales management & automated lead routing engine',
    featured: false,
    date: '2026',
    description: 'An enterprise CRM platform unifying email, WhatsApp, call logs, and deal pipelines into a single high-performance dashboard for sales teams.',
    fullDescription: 'OmniCRM empowers enterprise sales reps with automated lead routing, call recording sync, deal stage velocity tracking, and predictive revenue forecasting.',
    metrics: [
      { label: 'Leads Processed', value: '2M+' },
      { label: 'Sales Efficiency', value: '+38%' },
      { label: 'Enterprise Users', value: '5,000+' }
    ],
    features: [
      'Kanban Deal Pipeline Drag-and-Drop Interface',
      'WhatsApp & Email Conversation Sync',
      'Automated Lead Assignment AI Rules',
      'Custom Executive Analytics & Export Reports'
    ],
    technologies: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS']
  }
]

export function getPortfolioProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
}

