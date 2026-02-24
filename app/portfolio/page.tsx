'use client'

import { motion } from 'framer-motion'
import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

const projects = [
  {
    num: "01",
    title: 'Shipcomarine',
    category: 'Maritime Platform',
    desc: 'Real-time fleet tracking. Analytics dashboard. 10,000+ vessels monitored.',
    tech: ['Next.js', 'PostgreSQL', 'WebSockets'],
    image: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
  },
  {
    num: "02",
    title: 'Naas Trading',
    category: 'Trading Platform',
    desc: 'Enterprise trading ecosystem. Real-time market data. $2M+ daily volume.',
    tech: ['React', 'Node.js', 'Redis'],
    image: 'linear-gradient(135deg, #166534 0%, #22c55e 100%)',
  },
  {
    num: "03",
    title: 'Sierra',
    category: 'Digital Experience',
    desc: 'Award-winning interface. 50,000+ monthly users. 98% satisfaction.',
    tech: ['Next.js', 'Framer Motion', 'Supabase'],
    image: 'linear-gradient(135deg, #7c2d12 0%, #f97316 100%)',
  },
  {
    num: "04",
    title: 'Immune.ae',
    category: 'Health & Wellness',
    desc: 'Mobile-first platform. Personalized recommendations. 10,000+ downloads.',
    tech: ['React Native', 'AI/ML', 'Firebase'],
    image: 'linear-gradient(135deg, #831843 0%, #ec4899 100%)',
  },
]

export default function PortfolioV2() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#0a0a0a]">
        {/* Header */}
        <section className="pt-32 pb-12 px-6 border-b border-zinc-800">
          <div className="max-w-[1600px] mx-auto">

          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-[#6366f1]" />
            <span className="text-sm tracking-[0.2em] uppercase text-zinc-500">
              Selected Work
            </span>
          </div>

          <h1 className="font-display text-[clamp(3rem,10vw,12rem)] font-black leading-[0.85] tracking-tighter text-white mb-8">
            Portfolio
          </h1>

          <div className="flex items-center justify-between">
            <p className="text-xl text-zinc-400 max-w-2xl">
              Real projects. Real results. Real impact.
            </p>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={scrollPrev}
                className="w-12 h-12 border border-zinc-800 hover:border-[#6366f1] flex items-center justify-center transition-colors"
              >
                <span className="text-xl">←</span>
              </button>
              <button
                onClick={scrollNext}
                className="w-12 h-12 border border-zinc-800 hover:border-[#6366f1] flex items-center justify-center transition-colors"
              >
                <span className="text-xl">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll */}
      <section className="py-24">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 px-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-none w-[90vw] md:w-[600px] group cursor-pointer"
              >
                {/* Image area */}
                <div
                  className="relative w-full h-[400px] mb-8 overflow-hidden"
                  style={{ background: project.image }}
                >
                  {/* Number overlay */}
                  <div className="absolute top-8 left-8 text-9xl font-black text-white/10 group-hover:text-white/20 transition-colors">
                    {project.num}
                  </div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <span className="text-white text-xl font-medium">View Case Study →</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm tracking-[0.2em] uppercase text-zinc-600">
                      {project.category}
                    </span>
                    <div className="h-px flex-grow bg-zinc-800" />
                  </div>

                  <h3 className="font-display text-5xl font-bold text-white mb-4 group-hover:text-[#6366f1] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-lg text-zinc-400 mb-6">
                    {project.desc}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 border border-zinc-800 text-xs text-zinc-500 uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-zinc-800">
        <div className="max-w-[1600px] mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-8">
            Ready to build{' '}
            <span className="text-[#6366f1]">yours</span>?
          </h2>

          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-6 bg-[#6366f1] text-white font-medium text-lg overflow-hidden"
            >
              <span className="relative z-10">Start Your Project</span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[#0a0a0a] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Start Your Project
              </span>
            </motion.button>
          </Link>
        </div>
      </section>
    </main>
    <Footer />
    </>
  )
}
