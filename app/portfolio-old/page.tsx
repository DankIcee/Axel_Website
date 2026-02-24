'use client'

import { motion } from 'framer-motion'
import { ProjectCard } from '@/components/ui/project-card'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const projects = [
  {
    title: 'Shipcomarine',
    description: 'A robust, high-performance maritime logistics platform delivering real-time tracking, fleet management, and analytics for the modern shipping industry.',
    category: 'Platform',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&auto=format&fit=crop',
    tags: ['Next.js', 'TypeScript', 'Real-time', 'Analytics'],
  },
  {
    title: 'Naas Trading',
    description: 'Enterprise-grade corporate trading ecosystem featuring advanced market analysis, portfolio management, and secure transaction processing at scale.',
    category: 'Enterprise',
    image: 'https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=1200&auto=format&fit=crop',
    tags: ['React', 'Node.js', 'Financial', 'Security'],
  },
  {
    title: 'Sierra',
    description: 'Sleek, modern digital experience platform revolutionizing user engagement through intuitive design and seamless interactions.',
    category: 'Digital Experience',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1200&auto=format&fit=crop',
    tags: ['UI/UX', 'Framer Motion', 'Web App', 'Design'],
  },
  {
    title: 'Immune.ae',
    description: 'Premium mobile application interface for a leading health and supplement brand, delivering personalized wellness experiences.',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop',
    tags: ['React Native', 'Health Tech', 'iOS', 'Android'],
  },
]

export default function PortfolioPage() {
  return (
    <>
    <main className="min-h-screen">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Link href="/">
            <motion.button
              whileHover={{ x: -4 }}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl md:text-7xl font-bold mb-6">
              Our{' '}
              <span className="gradient-text">
                Work
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Case studies showcasing our commitment to engineering excellence and design innovation.
            </p>
          </motion.div>
        </div>

        {/* Background accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                {...project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to build something{' '}
              <span className="gradient-text">exceptional</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your project and turn your vision into reality.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full font-display font-medium text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
              >
                Start a Project
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  )
}
