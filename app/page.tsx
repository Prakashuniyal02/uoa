import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero'
import { LeadershipSection } from '@/components/home/leadership'
import { AboutSection } from '@/components/home/about'
// import { AboutLegacySection } from '@/components/home/about-legacy'
import { QuickLinksSection } from '@/components/home/quick-links'
import { OnlinePortalsSection } from '@/components/home/online-portals'
import { FeaturedProgramsSection } from '@/components/home/featured-programs'
import { NewsEventsSection } from '@/components/home/news-events'
import { TestimonialsSection } from '@/components/home/testimonials'
import { MapSection } from '@/components/home/map-section'
import { Chatbot } from '@/components/chatbot'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <LeadershipSection />
        <AboutSection />
        {/* <AboutLegacySection /> */}
        <QuickLinksSection />
        <OnlinePortalsSection />
        <FeaturedProgramsSection />
        <NewsEventsSection />
        <TestimonialsSection />
        <MapSection />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
