import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { AboutHero } from '@/components/about-hero'
import { AboutStory } from '@/components/about-story'
import { AboutValues } from '@/components/about-values'
import { AboutTeam } from '@/components/about-team'
import { AboutFaq } from '@/components/about-faq'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: "About DevForDevs | Website Development Company & IT Training Institute",

  description:
    "Learn about DevForDevs, a leading Website Development Company offering Web Development, Mobile App Development, School ERP Software, UI/UX Design, SEO Services, AI Solutions and Professional IT Training in India.",

  keywords: [
    "About DevForDevs",
    "Website Development Company",
    "Web Development Company India",
    "App Development Company",
    "School ERP",
    "Software Development Company",
    "UI UX Design",
    "SEO Services",
    "IT Training Institute",
    "Full Stack Development",
    "React JS",
    "Next.js",
    "Node.js",
    "MERN Stack",
  ],

  alternates: {
    canonical: "https://www.devfordevs.in/about",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "About DevForDevs | Website Development Company",

    description:
      "Discover DevForDevs, a trusted Website Development Company providing professional Web Development, Mobile App Development, ERP Software, SEO Services and IT Training.",

    url: "https://www.devfordevs.in/about",

    siteName: "DevForDevs",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "About DevForDevs",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "About DevForDevs",

    description:
      "Learn more about DevForDevs, our team, values, mission and software development services.",

    images: ["/logo-image.jpg"],
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutTeam />
        <AboutFaq />
      </div>
      <Footer />
    </main>
  )
}
