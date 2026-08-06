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
import { Process } from '@/components/process'
import { Footer } from '@/components/footer'
import { getRecentBlogs } from '@/lib/blog-service'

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
      <Process />
      <Footer />
    </main>
  )
}

