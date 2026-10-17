import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { CoursesHero } from '@/components/courses-hero'
import { CoursesCatalog } from '@/components/courses-catalog'
import { CoursesRoadmap } from '@/components/courses-roadmap'
import { CoursesBenefits } from '@/components/courses-benefits'
import { CoursesSchedule } from '@/components/courses-schedule'
import { CoursesFaq } from '@/components/courses-faq'
import { courseFaqs } from '@/lib/courses-faq-data'
import { CoursesCta } from '@/components/courses-cta'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: "Best Web Development & App Development Courses in Ghaziabad 2026 | DevForDevs Academy",
  description:
    "Join DevForDevs IT Academy in Ghaziabad. We offer top-ranked courses in Web Development, MERN Stack, MEAN Stack, React Native App Development, UI/UX Design, and Video Editing with 1-on-1 mentorship, live projects & 100% placement support.",
  keywords: [
    "best it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "mern stack course in ghaziabad",
    "mean stack course in ghaziabad",
    "react js course in ghaziabad",
    "full stack web development course ghaziabad",
    "next.js 15 course ghaziabad",
    "node.js course in ghaziabad",
    "website development training ghaziabad",
    "ui ux design course in ghaziabad",
    "video editing course in ghaziabad",
    "coding institute in dasna ghaziabad",
    "mobile app development with react native",
    "best coding classes delhi ncr",
    "it courses in ghaziabad with placement",
    "programming classes in ghaziabad",
    "devfordevs academy courses",
    "online full stack coding bootcamp",
    "learn mern stack online with live mentor",
    "best online web development course"
  ],
  alternates: {
    canonical: "https://www.devfordevs.in/courses",
    languages: {
      "en-US": "https://www.devfordevs.in/courses",
      "en-GB": "https://www.devfordevs.in/courses",
      "en-CA": "https://www.devfordevs.in/courses",
      "en-AU": "https://www.devfordevs.in/courses",
      "en-IN": "https://www.devfordevs.in/courses",
      "x-default": "https://www.devfordevs.in/courses",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
  openGraph: {
    title: "Best Web & App Development Courses in Ghaziabad | DevForDevs Academy",
    description:
      "Master Web Development, MERN/MEAN Stack, React Native App Development, UI/UX Design, and Video Editing with live projects & 100% placement support in Ghaziabad.",
    url: "https://www.devfordevs.in/courses",
    siteName: "DevForDevs IT Academy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Professional IT Training Courses in Ghaziabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web & App Development Courses in Ghaziabad | DevForDevs",
    description:
      "Professional Web Development, App Development, MERN Stack, UI/UX, and Video Editing courses in Ghaziabad with live 1-on-1 mentorship.",
    images: ["/logo-image.jpg"],
  },
}

export default function CoursesPage() {
  const siteUrl = 'https://www.devfordevs.in'

  const providerInfo = {
    '@type': 'EducationalOrganization',
    name: 'DevForDevs IT Academy Ghaziabad',
    url: siteUrl,
    telephone: '+91-8512889586',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rafikabad Colony, Dasna',
      addressLocality: 'Ghaziabad',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201001',
      addressCountry: 'IN',
    },
  }

  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DevForDevs Professional IT Training & Coding Courses in Ghaziabad',
    description: 'Comprehensive software development and design courses covering Web Development, MERN Stack, MEAN Stack, React Native, UI/UX, and Video Editing in Ghaziabad.',
    url: `${siteUrl}/courses`,
    itemListElement: [
      {
        '@type': 'Course',
        position: 1,
        name: 'MERN Stack Course in Ghaziabad: Complete Software Development Training',
        description: 'Master MongoDB, Express.js, React.js, and Node.js to build enterprise-grade full-stack web applications with live SaaS projects in Ghaziabad.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT12W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      },
      {
        '@type': 'Course',
        position: 2,
        name: 'Website Development Course in Ghaziabad (HTML5, CSS3, JavaScript & React)',
        description: 'Start your software development journey. Learn HTML5, CSS3, JavaScript, and React to build responsive websites with real projects in Ghaziabad.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      },
      {
        '@type': 'Course',
        position: 3,
        name: 'React Native Mobile App Development Course in Ghaziabad',
        description: 'Build native iOS and Android mobile applications with React Native, Expo, offline sync, and app store deployment in Ghaziabad.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      },
      {
        '@type': 'Course',
        position: 4,
        name: 'MEAN Stack Course in Ghaziabad (MongoDB, Express, Angular & Node.js)',
        description: 'Master enterprise full-stack engineering with Angular 19, TypeScript, Express, and MongoDB in Ghaziabad with placement assistance.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT12W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      },
      {
        '@type': 'Course',
        position: 5,
        name: 'Video Editing & Motion Graphics Course in Ghaziabad',
        description: 'Master Adobe Premiere Pro, After Effects, cinematic color grading, sound design, and viral short-form content creation in Ghaziabad.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      },
      {
        '@type': 'Course',
        position: 6,
        name: 'UI/UX Design Course in Ghaziabad (Figma & Design Systems)',
        description: 'Master user research, wireframing, interactive prototyping, and design systems in Figma for modern digital products in Ghaziabad.',
        provider: providerInfo,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT8W',
          location: 'Ghaziabad, Uttar Pradesh, India',
        }
      }
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: courseFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: `${siteUrl}/courses` },
    ],
  }

  const educationalOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'DevForDevs Academy',
    url: siteUrl,
    logo: `${siteUrl}/logo-image.jpg`,
    description: 'Premier tech academy and IT training institute specializing in MERN Stack, React, Next.js, Node.js, and UI/UX design.',
    sameAs: [
      'https://github.com/JinUstad',
      'https://www.linkedin.com'
    ]
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalOrgSchema) }}
      />
      <Navbar />
      <div className="flex-grow">
        <CoursesHero />
        <CoursesCatalog />
        <CoursesRoadmap />
        <CoursesBenefits />
        <CoursesSchedule />
        <CoursesFaq />
        <CoursesCta />
      </div>
      <Footer />
    </main>
  )
}
