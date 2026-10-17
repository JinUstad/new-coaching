import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { ServicesHero } from '@/components/services-hero'
import { ServicesList } from '@/components/services-list'
import { ServicesTech } from '@/components/services-tech'
import { ServicesProcess } from '@/components/services-process'
import { ServicesPricing } from '@/components/services-pricing'
import { ServicesCta } from '@/components/services-cta'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: "Custom Web & App Development Services | Global Software Agency | DevForDevs",

  description:
    "DevForDevs provides enterprise Website Development, Mobile App Development, Next.js SaaS, School ERP Software, UI/UX Design, and Offshore Engineering services to businesses worldwide and in India.",

  keywords: [
    "custom software development services",
    "web development services",
    "mobile app development services",
    "hire react developers",
    "offshore web development",
    "white label development agency",
    "next.js development agency",
    "best web development company in ghaziabad",
    "mobile app development in ghaziabad",
    "school erp software development",
    "ui ux design services worldwide",
    "devfordevs services"
  ],

  alternates: {
    canonical: "https://www.devfordevs.in/services",
    languages: {
      "en-US": "https://www.devfordevs.in/services",
      "en-GB": "https://www.devfordevs.in/services",
      "en-CA": "https://www.devfordevs.in/services",
      "en-AU": "https://www.devfordevs.in/services",
      "en-IN": "https://www.devfordevs.in/services",
      "x-default": "https://www.devfordevs.in/services",
    },
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Custom Web & App Development Services | DevForDevs",

    description:
      "Enterprise Website Development, Mobile Apps, Next.js SaaS, and Offshore Tech Solutions for businesses worldwide.",

    url: "https://www.devfordevs.in/services",

    siteName: "DevForDevs",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Website Development Services | DevForDevs",

    description:
      "Professional Website Development, Mobile App Development, ERP Software, SEO Services and IT Training.",

    images: ["/logo-image.jpg"],
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <ServicesHero />
        <ServicesList />
        <ServicesTech />
        <ServicesProcess />
        <ServicesPricing />
        <ServicesCta />
      </div>
      <Footer />
    </main>
  )
}
