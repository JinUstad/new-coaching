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
  title: "Website Development Services | App Development, ERP & SEO | DevForDevs",

  description:
    "Explore DevForDevs professional services including Website Development, Mobile App Development, School ERP Software, Custom Software Development, UI/UX Design, SEO Services, AI Solutions and IT Training.",

  keywords: [
    "Website Development Services",
    "Web Development Company",
    "Mobile App Development",
    "School ERP Software",
    "ERP Development",
    "Custom Software Development",
    "React JS Development",
    "Next.js Development",
    "Node.js Development",
    "MERN Stack Development",
    "UI UX Design Services",
    "SEO Services",
    "AI Solutions",
    "IT Training",
    "DevForDevs"
  ],

  alternates: {
    canonical: "https://www.devfordevs.in/services",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Professional Website Development Services | DevForDevs",

    description:
      "We provide Website Development, Mobile App Development, School ERP Software, UI/UX Design, SEO Services, AI Solutions and Professional IT Training.",

    url: "https://www.devfordevs.in/services",

    siteName: "DevForDevs",

    locale: "en_IN",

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
