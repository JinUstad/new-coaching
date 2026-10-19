import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { getRecentBlogs } from '@/lib/blog-service'

const About = dynamic(() => import('@/components/about').then((m) => m.About))
const PromptSpecialClass = dynamic(() => import('@/components/prompt-special-class').then((m) => m.PromptSpecialClass))
const Services = dynamic(() => import('@/components/services').then((m) => m.Services))
const FeaturedPortfolio = dynamic(() => import('@/components/featured-portfolio').then((m) => m.FeaturedPortfolio))
const Statistics = dynamic(() => import('@/components/statistics').then((m) => m.Statistics))
const AgencyBridgeSection = dynamic(() => import('@/components/agency-bridge-section').then((m) => m.AgencyBridgeSection))
const WhyChooseMe = dynamic(() => import('@/components/why-choose-me').then((m) => m.WhyChooseMe))
const Courses = dynamic(() => import('@/components/courses').then((m) => m.Courses))
const LatestBlogs = dynamic(() => import('@/components/latest-blogs').then((m) => m.LatestBlogs))
const Footer = dynamic(() => import('@/components/footer').then((m) => m.Footer))

export const metadata: Metadata = {
  title: "DevForDevs – Custom Web & App Development Company | IT Training Institute Ghaziabad",
  description:
    "DevForDevs is a global software development company and top IT training institute in Ghaziabad. Delivering high-performance Web Development, Mobile Apps, and Next.js SaaS worldwide, with industry-leading coding courses in MERN/MEAN stack and 100% placement support.",
  keywords: [
    "custom software development company",
    "web development company",
    "mobile app development company",
    "offshore software development agency",
    "hire full stack developers",
    "react js nextjs agency",
    "best it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "mern stack course in ghaziabad",
    "mean stack course in ghaziabad",
    "online coding bootcamp with placement",
    "ui ux design services worldwide",
    "software development company in ghaziabad",
    "devfordevs it academy"
  ],
  alternates: {
    canonical: "https://www.devfordevs.in",
    languages: {
      "en-US": "https://www.devfordevs.in",
      "en-GB": "https://www.devfordevs.in",
      "en-CA": "https://www.devfordevs.in",
      "en-AU": "https://www.devfordevs.in",
      "en-IN": "https://www.devfordevs.in",
      "x-default": "https://www.devfordevs.in",
    },
  },
  openGraph: {
    title: "DevForDevs – Custom Web & App Development Company | IT Academy",
    description:
      "Enterprise Web Development, Mobile App Engineering, and Industry-Grade IT Training Courses with live project mentorship.",
    url: "https://www.devfordevs.in",
    siteName: "DevForDevs",
    locale: "en_US",
    alternateLocale: ["en_IN", "en_GB", "en_CA", "en_AU", "en_AE"],
    type: "website",
    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Global Software Studio & IT Academy",
      },
    ],
  },
}

export default async function Home() {
  const recentBlogs = await getRecentBlogs(3);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <PromptSpecialClass />
      <Services />
      <FeaturedPortfolio />
      <Statistics />
      <AgencyBridgeSection />
      <WhyChooseMe />
      <Courses />
      <LatestBlogs blogs={recentBlogs} />
      <Footer />
    </main>
  )
}

