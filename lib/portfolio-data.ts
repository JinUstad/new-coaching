export interface PortfolioProject {
  id: string
  slug: string
  title: string
  client: string
  category: 'Esports & Gaming' | 'SaaS & Cloud' | 'E-Commerce' | 'Mobile Apps' | 'Enterprise Systems'
  description: string
  fullDescription: string
  tagline: string
  image?: string
  liveUrl?: string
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
    id: 'xylo-esports',
    slug: 'xylo-esports-platform',
    title: 'Xylo Esports - Tournament & Live Gaming Platform',
    client: 'Xylo Gaming Media',
    category: 'Esports & Gaming',
    tagline: 'Real-time tournament engine, live brackets & player leaderboard portal',
    featured: true,
    date: '2026',
    description: 'A high-speed esports tournament platform featuring live bracket generation, real-time match scores, automated prize distribution, and team management for 50,000+ gamers.',
    fullDescription: 'Xylo Esports is a cutting-edge competitive gaming destination engineered to host large-scale battle royale and FPS tournaments. Built with Next.js 15, WebSockets, and Supabase, it allows thousands of concurrent gamers to form rosters, register for daily cups, track kill/death ratios, and view live stream embeds with real-time leaderboard updates.',
    metrics: [
      { label: 'Registered Gamers', value: '50,000+' },
      { label: 'Tournaments Hosted', value: '1,200+' },
      { label: 'Real-time Sync', value: '<30ms' }
    ],
    features: [
      'Automated Single & Double Elimination Tournament Brackets',
      'Real-Time WebSocket Scoreboards & Live Match Updates',
      'Player Stats Tracking & Automated Leaderboards',
      'Team Roster & Clan Management Modules',
      'Twitch & YouTube Live Stream Embedding with Live Chat'
    ],
    technologies: ['Next.js 15', 'TypeScript', 'WebSockets', 'Supabase', 'Tailwind CSS', 'Framer Motion'],
    testimonial: {
      quote: 'DevforDevs built Xylo Esports from scratch into one of the smoothest competitive gaming platforms. The real-time bracket updates and zero-lag leaderboards are incredible.',
      author: 'Aman "Vortex" Verma',
      role: 'Founder & CEO',
      company: 'Xylo Esports'
    }
  },
  {
    id: 'apex-gaming',
    slug: 'apex-gaming-league-portal',
    title: 'Apex Gaming League - Live Tournament Stream Engine',
    client: 'Apex Gaming Network',
    category: 'Esports & Gaming',
    tagline: 'Next-gen streaming hub and automated match lobby manager',
    featured: true,
    date: '2026',
    description: 'An interactive streaming and tournament hub for professional esports leagues with live video overlays, instant match replays, and sponsor banner automation.',
    fullDescription: 'Apex Gaming League provides esports casters and organizers with a unified control room to broadcast live matches, update tournament brackets in real time, and process team payouts securely.',
    metrics: [
      { label: 'Monthly Viewers', value: '250,000+' },
      { label: 'Live Stream Lag', value: '0.8s' },
      { label: 'Prize Pool Managed', value: '$150K+' }
    ],
    features: [
      'Dynamic OBS Stream Overlays & Custom Graphics',
      'Instant Match Replay Storage & Clip Sharing',
      'Automated Sponsor Banner Rotations',
      'Integrated Player Wallet & Payout Gateways'
    ],
    technologies: ['React 19', 'Node.js', 'Express', 'FFmpeg', 'Socket.io', 'Tailwind CSS']
  },
  {
    id: 'devflow-saas',
    slug: 'devflow-saas-analytics-workspace',
    title: 'DevFlow - Developer Analytics & Code Intelligence SaaS',
    client: 'DevFlow Inc.',
    category: 'SaaS & Cloud',
    tagline: 'AI-driven code quality metrics and team velocity analytics',
    featured: true,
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
    category: 'E-Commerce',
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
