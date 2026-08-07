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
  title: "MERN Stack & Full Stack Web Development Courses 2026 | DevForDevs Academy",
  description:
    "Join DevForDevs IT Academy for industry-leading MERN Stack, React.js, Next.js 15, Node.js, UI/UX Design, and Full-Stack Web Development courses with live projects, 1-on-1 mentorship, and placement assistance.",
  keywords: [
    "MERN Stack Course",
    "Full Stack Web Development Course 2026",
    "React JS Course",
    "Next.js 15 Course",
    "Node.js Course",
    "Website Development Training",
    "UI UX Design Course in Figma",
    "Backend Development Course",
    "Mobile App Development with React Native",
    "IT Training Institute India",
    "Coding Bootcamp with Placement Assistance",
    "Live 1-on-1 Coding Mentorship",
    "Frontend Development with Tailwind CSS",
    "Software Engineering Classes",
    "DevForDevs Academy Courses",
    "React 19 Training",
    "MongoDB Database Course",
    "Web Design Training Institute",
    "Online Coding Classes India",
    "Prompt Engineering AI Course"
  ],
  alternates: {
    canonical: "https://www.devfordevs.in/courses",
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
    title: "MERN Stack & Full Stack Web Development Courses 2026 | DevForDevs Academy",
    description:
      "Master MERN Stack, React.js, Next.js 15, Node.js, UI/UX Design, and Full-Stack Web Development with real SaaS projects & 1-on-1 mentorship.",
    url: "https://www.devfordevs.in/courses",
    siteName: "DevForDevs",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Professional IT Training Courses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MERN Stack & Full Stack Web Development Courses | DevForDevs",
    description:
      "Professional MERN Stack, React.js, Next.js 15, Node.js, UI/UX, and Mobile App Development Courses with live 1-on-1 mentorship.",
    images: ["/logo-image.jpg"],
  },
}

export default function CoursesPage() {
  const siteUrl = 'https://www.devfordevs.in'

  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DevForDevs Professional IT Training & Coding Courses',
    description: 'Comprehensive software development and design courses covering MERN Stack, Next.js 15, React 19, Node.js, and UI/UX.',
    url: `${siteUrl}/courses`,
    itemListElement: [
      {
        '@type': 'Course',
        position: 1,
        name: 'MERN Stack Course: Complete Software Development Training',
        description: 'Master MongoDB, Express.js, React.js, and Node.js to build enterprise-grade full-stack web applications with live SaaS projects.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT12W',
        }
      },
      {
        '@type': 'Course',
        position: 2,
        name: 'Next.js Course: Full Stack Web Development Training',
        description: 'Learn Next.js 15 App Router, React 19 Server Components, Server Actions, and Tailwind CSS with real-world deployments.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT12W',
        }
      },
      {
        '@type': 'Course',
        position: 3,
        name: 'Frontend Development Course (React.js, Tailwind CSS)',
        description: 'Become a skilled frontend engineer mastering modern React.js, state management, responsive UI design, and REST APIs.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
        }
      },
      {
        '@type': 'Course',
        position: 4,
        name: 'Backend Development Course (Node.js, Express.js, MongoDB)',
        description: 'Engineer robust server-side APIs, database architectures, authentication, and cloud deployment pipelines.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
        }
      },
      {
        '@type': 'Course',
        position: 5,
        name: 'UI UX Course: Professional Web Design & Figma Training',
        description: 'Master user research, wireframing, interactive prototyping, and design systems in Figma for modern digital products.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT8W',
        }
      },
      {
        '@type': 'Course',
        position: 6,
        name: 'React Native Mobile App Development Course',
        description: 'Build native iOS and Android applications with React Native, Expo, offline sync, and app store deployment workflows.',
        provider: {
          '@type': 'Organization',
          name: 'DevForDevs Academy',
          url: siteUrl,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'PT10W',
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
