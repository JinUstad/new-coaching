import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { ContactHero } from '@/components/contact-hero'
import { ContactInfo } from '@/components/contact-info'
import { ContactProcess } from '@/components/contact-process'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: "Contact DevForDevs – IT Institute & Software Studio in Ghaziabad",

  description:
    "Visit DevForDevs IT Academy in Dasna, Ghaziabad or get in touch for Web Development, Mobile App Development, and IT Training Course inquiries. Call +91-8512889586.",

  keywords: [
    "contact devfordevs ghaziabad",
    "it training institute in ghaziabad contact",
    "coding classes in dasna ghaziabad",
    "web development training ghaziabad address",
    "computer coaching center ghaziabad",
    "devfordevs phone number",
    "devfordevs dasna ghaziabad",
    "best computer institute near me ghaziabad"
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
