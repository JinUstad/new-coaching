import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { FeaturedPortfolio } from '@/components/featured-portfolio'
import { Statistics } from '@/components/statistics'
import { AgencyBridgeSection } from '@/components/agency-bridge-section'
import { WhyChooseMe } from '@/components/why-choose-me'
import { Courses } from '@/components/courses'
import { PromptSpecialClass } from '@/components/prompt-special-class'
import { LatestBlogs } from '@/components/latest-blogs'
import { Footer } from '@/components/footer'
import { getRecentBlogs } from '@/lib/blog-service'

export const metadata: Metadata = {
  title: "Best IT Training Institute in Ghaziabad | Web Development & App Development Courses",
  description:
    "DevForDevs is the top-rated IT Training Institute & Software Development Company in Ghaziabad. Join industry-leading courses in Web Development, MERN Stack, React Native App Development, UI/UX Design, and Video Editing with 100% placement support.",
  keywords: [
    "best it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "mern stack course in ghaziabad",
    "mean stack course in ghaziabad",
    "coding institute in ghaziabad",
    "full stack web development classes ghaziabad",
    "react js course in ghaziabad",
    "ui ux design course in ghaziabad",
    "video editing course in ghaziabad",
    "computer coaching institute in dasna ghaziabad",
    "software development company in ghaziabad",
    "website development services ghaziabad",
    "devfordevs it academy ghaziabad"
  ],
  alternates: {
    canonical: "https://www.devfordevs.in",
  },
  openGraph: {
    title: "Best IT Training Institute in Ghaziabad | Web & App Development Courses | DevForDevs",
    description:
      "Master Web Development, App Development, MERN Stack, UI/UX Design & Video Editing with live projects & 100% placement support in Ghaziabad.",
    url: "https://www.devfordevs.in",
    siteName: "DevForDevs IT Academy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs IT Training Institute Ghaziabad",
      },
    ],
  },
}

export default async function Home() {
  const recentBlogs = await getRecentBlogs(6);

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

