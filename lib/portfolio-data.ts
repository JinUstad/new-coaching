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

export interface ProjectChartItem {
  label: string
  value: number
  displayValue?: string
  color?: string
  note?: string
}

export interface ProjectChart {
  title: string
  subtitle?: string
  badge?: string
  type: 'bar' | 'donut'
  totalLabel?: string
  footnote?: string
  items: ProjectChartItem[]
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
  appReleaseLabel?: string
  appReleaseBadge?: string
  packageName?: string
  appStatusNote?: string
  githubUrl?: string
  date: string
  featured?: boolean
  metrics: { label: string; value: string }[]
  features: string[]
  technologies: string[]
  charts?: ProjectChart[]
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
    packageName: 'com.devfordevs.rentwala',
    appStatusNote: 'Package com.devfordevs.rentwala is currently in Google Play Closed Testing — the public Play Store install link will be published here upon approval.',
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
    id: 'meraelegant',
    slug: 'meraelegant-school-website-and-app',
    title: 'MeraElegant (Elegant Public School) - School Website & Mobile App',
    client: 'Elegant Public School, Mayur Vihar, Dasna',
    category: 'Mobile Apps',
    tagline: 'Official school web portal and Google Play mobile app connecting students, parents, teachers, and transport staff',
    featured: true,
    date: '2026',
    image: '/images/projects/meraelegant/feature-graphic-1024x500.png',
    liveUrl: 'https://meraelegant.in',
    appReleaseUrl: 'https://play.google.com/store/apps/details?id=com.devfordevs.meraelegant',
    appReleaseLabel: 'Get it on Google Play',
    appReleaseBadge: 'Live on Google Play',
    packageName: 'com.devfordevs.meraelegant',
    appStatusNote: 'Published on Google Play (com.devfordevs.meraelegant) for students, parents, teachers, and school transport staff of Elegant Public School.',
    description: 'A complete digital ecosystem for Elegant Public School combining an admissions-ready React school website at meraelegant.in with a bilingual English & Hindi Android application on Google Play.',
    fullDescription: 'MeraElegant (Elegant Public School) unifies the school’s public web presence and everyday campus communication into one connected platform. The React 19 & Vite web portal showcases Play School to Class 8 programs, campus facilities, galleries, competitions, and admissions enquiries. Alongside it, the official Expo React Native Android app (com.devfordevs.meraelegant, live on Google Play) gives Students & Parents instant access to attendance analytics, homework, worksheets, timetables, exam results, report cards, fee histories, school transport, announcements, leave requests, and grievances, while equipping Teachers and Transport Drivers with dedicated role-based workflows.',
    metrics: [
      { label: 'Students Served', value: '650+' },
      { label: 'Expert Educators', value: '35+' },
      { label: 'Campus Wings', value: 'Play – Class 8' }
    ],
    features: [
      'Student & Parent App: Attendance Analytics, Homework, Worksheets, Syllabus & Timetables',
      'Exams, Report Cards & Fee Payment History with PDF Export & Sharing',
      'Teacher Suite: Attendance Marking, Assignment Publishing, Datesheets & Result Entry',
      'Dedicated School Transport Driver Dashboard & Route Visibility',
      'Bilingual English & Hindi Interface with Automatic Transliteration & Dark Mode',
      'Public Admissions & Campus Website at meraelegant.in with Enquiry & Competition Portals'
    ],
    technologies: ['React Native (Expo)', 'React 19', 'Vite', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    screenshots: [
      {
        src: '/images/projects/meraelegant/screenshot-03.png',
        alt: 'Elegant Public School student dashboard with enrollment card and attendance analytics chart',
        label: 'Student Dashboard'
      },
      {
        src: '/images/projects/meraelegant/screenshot-01.png',
        alt: 'Elegant Public School mobile navigation drawer showing Fees, Worksheets, Syllabus, Report Card, and Leave Requests',
        label: 'Modules Drawer'
      },
      {
        src: '/images/projects/meraelegant/screenshot-02.png',
        alt: 'Elegant Public School role-based Parent and Teacher login portal with Dark Mode toggle',
        label: 'Parent & Teacher Login'
      },
      {
        src: '/images/projects/meraelegant/screenshot-04.png',
        alt: 'Elegant Public School app settings screen with Dark Mode and Hindi language toggle',
        label: 'Bilingual & Theme'
      }
    ],
    charts: [
      {
        title: 'Ecosystem Screen & Module Coverage',
        subtitle: 'Verified modules shipped across mobile user roles and the public school portal',
        badge: '40 Screens',
        type: 'donut',
        totalLabel: 'Modules',
        footnote: 'Covers Student/Parent, Teacher, Transport Driver, and Public Web views backed by Supabase.',
        items: [
          { label: 'Student & Parent App', value: 16, displayValue: '16 screens', color: '#0284c7' },
          { label: 'Teacher App Portal', value: 15, displayValue: '15 screens', color: '#10b981' },
          { label: 'Public School Website', value: 6, displayValue: '6 pages', color: '#f59e0b' },
          { label: 'Transport Driver Mode', value: 3, displayValue: '3 screens', color: '#8b5cf6' }
        ]
      },
      {
        title: 'School Campus Scale & Wing Structure',
        subtitle: 'Published academic figures from Elegant Public School (Session 2026–27)',
        badge: 'Play – Class 8',
        type: 'bar',
        footnote: 'Source: Elegant Public School official portal (meraelegant.in).',
        items: [
          { label: 'Happy Students Enrolled', value: 650, displayValue: '650+', color: '#0284c7', note: 'Across Play School, Kindergarten, Primary (1–5) & Middle (6–8)' },
          { label: 'Expert Educators', value: 35, displayValue: '35+', color: '#10b981', note: 'Maintaining a 15:1 student-teacher ratio' },
          { label: 'Holistic Co-Curricular Activities', value: 25, displayValue: '25+', color: '#f59e0b', note: 'STEM labs, coding, arts, yoga & sports' },
          { label: 'Academic Wings Covered', value: 4, displayValue: '4 Wings', color: '#8b5cf6', note: 'Playgroup, Nursery–UKG, Primary & Middle' }
        ]
      }
    ]
  },
  {
    id: 'puzzlewala',
    slug: 'puzzlewala-kids-learning-app',
    title: 'PuzzleWala - Bilingual Kids Jigsaw & Learning App (Ages 2–7)',
    client: 'PuzzleWala (In-House EdTech Product)',
    category: 'Mobile Apps',
    tagline: 'Khelo, Jodo, Seekho! 1,488 offline-first interactive puzzles across 3 age-adaptive stages in English & Hindi',
    featured: false,
    date: '2026',
    image: '/images/projects/puzzlewala/feature-graphic-1024x500.png',
    liveUrl: 'https://puzzlewala-web.vercel.app',
    appReleaseBadge: 'Android App (Pre-Release · Expo)',
    packageName: 'com.devfordevs.puzzlewala',
    appStatusNote: 'Android app (com.devfordevs.puzzlewala, v1.0.12) with 1,488 offline-first levels, SQLite sync queue, and Play Store assets ready.',
    description: 'An offline-first Expo React Native learning game for children aged 2–7 featuring 1,488 progressive levels, animated letter tracing, Hindi Aksharmala, 1–1000 numbers, and parent-protected controls.',
    fullDescription: 'PuzzleWala ("Khelo, Jodo, Seekho!") is a bilingual (English & Hindi) early-childhood educational game built with Expo React Native, SQLite, Zustand, and Supabase. Designed around three age-adaptive stages — Listen & Learn (Ages 2–4), Easy Puzzle (Ages 4–5), and Advanced Jigsaw (Ages 5–7) — it scales gently from 1-piece picture reveals up to classic multi-piece drag-and-drop jigsaws. All 1,488 levels work completely offline via local SQLite with automatic transactional cloud sync, accompanied by a Parent Math Gate, daily playtime limits, Android screen pinning, 12 collectible badges, and a companion Next.js web portal.',
    metrics: [
      { label: 'Interactive Levels', value: '1,488' },
      { label: 'Learning Worlds', value: '12 Sets' },
      { label: 'Age-Adaptive Modes', value: '3 Stages (2–7)' }
    ],
    features: [
      '3 Age-Adaptive Gameplay Modes: Listen & Learn (2–4), Easy Puzzle (4–5) & Advanced Jigsaw (5–7)',
      '1,000 Number Levels (Counting Visuals 1–30 & Numeral Recognition 31–1000)',
      'Complete Hindi Aksharmala (52 Letters: Swar, Vyanjan & Samyukt) + English A–Z Phonics & Tracing',
      '400 Picture Puzzles across 8 Worlds (Animals, Vehicles, Fruits, Veggies, Birds, Sea, Shapes, Colors)',
      'Offline-First SQLite Engine with Conflict-Free Supabase Cloud Sync & 12 Unlockable Badges',
      'Parent Math Gate, Playtime Limits, Screen Pinning & Bilingual Indian Voiceovers'
    ],
    technologies: ['React Native (Expo)', 'Next.js 16', 'TypeScript', 'SQLite', 'Zustand', 'Supabase', 'Reanimated'],
    screenshots: [
      {
        src: '/images/projects/puzzlewala/screenshot-1-home-ages.png',
        alt: 'PuzzleWala home screen showing age stages, puzzle packs, and daily quest',
        label: 'Age Stages & Packs'
      },
      {
        src: '/images/projects/puzzlewala/screenshot-2-write-learn.png',
        alt: 'PuzzleWala Listen & Learn screen with animated stroke writing and letter-by-letter spelling',
        label: 'Trace & Spell'
      },
      {
        src: '/images/projects/puzzlewala/screenshot-3-jigsaw-discover.png',
        alt: 'PuzzleWala Easy Jigsaw mode snapping pieces together for B for Ball',
        label: 'Easy Jigsaw'
      },
      {
        src: '/images/projects/puzzlewala/screenshot-4-hindi-numbers.png',
        alt: 'PuzzleWala Hindi Varnamala and Numbers to 1000 with natural Indian voiceover',
        label: 'Hindi & Numbers'
      },
      {
        src: '/images/projects/puzzlewala/screenshot-5-categories-50levels.png',
        alt: 'PuzzleWala 8 picture puzzle categories with 50 levels each',
        label: '400 Picture Levels'
      },
      {
        src: '/images/projects/puzzlewala/screenshot-6-rewards-celebration.png',
        alt: 'PuzzleWala Grand Celebration screen with stars, badges, and Parent Gate',
        label: 'Rewards & Parent Gate'
      }
    ],
    charts: [
      {
        title: 'Curriculum Level Distribution (1,488 Total)',
        subtitle: 'Exact level counts across all 12 learning sets in PuzzleWala',
        badge: '1,488 Levels',
        type: 'bar',
        footnote: 'All 1,488 levels are bundled offline in SQLite and playable without internet.',
        items: [
          { label: 'Numbers (1–1000)', value: 1000, displayValue: '1,000 levels', color: '#f59e0b', note: '1–30 counting pictures + 31–1000 numeral mastery' },
          { label: 'Picture Worlds (8 Categories × 50)', value: 400, displayValue: '400 levels', color: '#0ea5e9', note: 'Animals, Vehicles, Fruits, Veggies, Birds, Sea, Shapes, Colors' },
          { label: 'Hindi Aksharmala', value: 52, displayValue: '52 letters', color: '#ec4899', note: '13 Swar, 33 Vyanjan, 4 Samyukt, 2 Dwigun' },
          { label: 'English Alphabet A–Z', value: 26, displayValue: '26 letters', color: '#10b981', note: 'Phonics audio + animated stroke writing' },
          { label: 'Word Builder (Ages 5–7)', value: 10, displayValue: '10 words', color: '#8b5cf6', note: 'Three- and four-letter starter words' }
        ]
      },
      {
        title: 'Easy Puzzle Difficulty Progression (Ages 4–5)',
        subtitle: 'Gradual board and missing-piece scaling from level 1 to 61+',
        badge: '56px Snap Tolerance',
        type: 'bar',
        footnote: '35% ghost picture hint remains visible so young learners never get stuck.',
        items: [
          { label: 'Levels 1–10 (2×2 Board)', value: 1, displayValue: '1 missing piece', color: '#10b981' },
          { label: 'Levels 11–20 (2×2 Board)', value: 2, displayValue: '1–2 pieces', color: '#0ea5e9' },
          { label: 'Levels 21–30 (2×2 Board)', value: 2, displayValue: '2 missing pieces', color: '#6366f1' },
          { label: 'Levels 31–60 (3×2 Board)', value: 3, displayValue: '2–3 pieces', color: '#f59e0b' },
          { label: 'Levels 61+ (3×2 Board)', value: 4, displayValue: '3–4 pieces', color: '#ec4899' }
        ]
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

