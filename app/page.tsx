import { HeroV2 } from '@/components/sections/hero-v2'
import { ServicesV2 } from '@/components/sections/services-v2'
import { WhyAsyxaV2 } from '@/components/sections/why-asyxa-v2'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#0a0a0a]">
        <HeroV2 />
        <ServicesV2 />
        <WhyAsyxaV2 />
      </main>
      <Footer />
    </>
  )
}
