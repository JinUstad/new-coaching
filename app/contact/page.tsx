import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { ContactHero } from '@/components/contact-hero'
import { ContactInfo } from '@/components/contact-info'
import { ContactProcess } from '@/components/contact-process'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title:
    "Contact DevForDevs | Website Development Company & IT Training Institute",

  description:
    "Contact DevForDevs for Website Development, Mobile App Development, School ERP Software, UI/UX Design, SEO Services, AI Solutions and Professional IT Training. Get a free consultation today.",

  keywords: [
    "Contact DevForDevs",
    "Website Development Company",
    "Web Development Services",
    "Mobile App Development Company",
    "School ERP Software",
    "SEO Services",
    "UI UX Design",
    "IT Training Institute",
    "Software Development Company",
    "Contact Software Company",
    "Free Consultation",
    "DevForDevs"
  ],

  alternates: {
    canonical: "https://www.devfordevs.in/contact",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Contact DevForDevs | Website Development & IT Training",

    description:
      "Get in touch with DevForDevs for Website Development, Mobile App Development, ERP Software, SEO Services and Professional IT Training.",

    url: "https://www.devfordevs.in/contact",

    siteName: "DevForDevs",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact DevForDevs",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Contact DevForDevs",

    description:
      "Contact DevForDevs for Website Development, Mobile App Development and IT Training.",

    images: ["/logo-image.jpg"],
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <ContactHero />
        <ContactInfo />
        <ContactProcess />
      </div>
      <Footer />
    </main>
  )
}
