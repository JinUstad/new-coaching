import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { CoursesHero } from '@/components/courses-hero'
import { CoursesCatalog } from '@/components/courses-catalog'
import { CoursesBenefits } from '@/components/courses-benefits'
import { CoursesSchedule } from '@/components/courses-schedule'
import { CoursesFaq } from '@/components/courses-faq'
import { CoursesCta } from '@/components/courses-cta'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title:
    "IT Training Courses | MERN Stack, React, Node.js & App Development | DevForDevs",

  description:
    "Join DevForDevs to learn MERN Stack, React.js, Next.js, Node.js, Full Stack Web Development, UI/UX Design, Mobile App Development, AI and Professional IT Skills with industry-focused training.",

  keywords: [
    "IT Training Institute",
    "MERN Stack Course",
    "Full Stack Development Course",
    "React JS Course",
    "Next.js Course",
    "Node.js Course",
    "Web Development Course",
    "Mobile App Development Course",
    "UI UX Design Course",
    "Frontend Development",
    "Backend Development",
    "Programming Courses",
    "Software Training",
    "DevForDevs Academy"
  ],

  alternates: {
    canonical: "https://www.devfordevs.in/courses",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Professional IT Training Courses | DevForDevs Academy",

    description:
      "Learn MERN Stack, React.js, Next.js, Node.js, Web Development, Mobile App Development, UI/UX Design and AI with practical projects.",

    url: "https://www.devfordevs.in/courses",

    siteName: "DevForDevs",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Courses",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "IT Training Courses | DevForDevs",

    description:
      "Professional MERN Stack, React.js, Full Stack, UI/UX and App Development Courses.",

    images: ["/logo-image.jpg"],
  },
}
export default function CoursesPage() {
  const siteUrl = 'https://www.devfordevs.in'

  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'Course',
        name: 'Full Stack MERN & Next.js Development',
        description: 'Complete hands-on course covering MongoDB, Express.js, React.js, Node.js, Next.js, and TypeScript with real-world industry projects.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs',
          url: siteUrl,
        },
      },
      {
        '@type': 'Course',
        name: 'React.js & Modern Frontend Architecture',
        description: 'Master modern React, state management with Redux/Zustand, Tailwind CSS, performance optimization, and SSR.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs',
          url: siteUrl,
        },
      },
      {
        '@type': 'Course',
        name: 'Mobile App Development with React Native',
        description: 'Build cross-platform iOS and Android applications with React Native, Expo, offline storage, and push notifications.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs',
          url: siteUrl,
        },
      },
    ],
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: `${siteUrl}/courses` },
    ],
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <div className="flex-grow">
        <CoursesHero />
        <CoursesCatalog />
        <CoursesBenefits />
        <CoursesSchedule />
        <CoursesFaq />
        <CoursesCta />
      </div>
      <Footer />
    </main>
  )
}
