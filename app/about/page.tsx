import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { AboutHero } from '@/components/about-hero'
import { AboutStory } from '@/components/about-story'
import { AboutValues } from '@/components/about-values'
import { AboutTeam } from '@/components/about-team'
import { AboutFaq } from '@/components/about-faq'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: "About DevForDevs – Top IT Training Institute & Software Company in Ghaziabad",

  description:
    "Learn about DevForDevs, Ghaziabad's premier IT training institute and software development studio. We mentor students in Web Development, App Development, and Full-Stack Engineering while delivering cutting-edge software solutions.",

  keywords: [
    "about devfordevs",
    "best it training institute in ghaziabad",
    "software development company in ghaziabad",
    "web development institute in ghaziabad",
    "coding classes in dasna ghaziabad",
    "full stack developer training ghaziabad",
    "app development company ghaziabad",
    "devfordevs it academy"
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
