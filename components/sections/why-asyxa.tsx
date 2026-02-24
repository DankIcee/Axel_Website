'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { AnimatedIcon } from '@/components/ui/animated-icon'

const features = [
  {
    title: 'Engineering Excellence',
    description: 'Built with the latest tech stack. TypeScript, Next.js, React Native, and cutting-edge frameworks that ensure scalability and performance.',
    icon: 'code' as const,
  },
  {
    title: 'Pixel-Perfect Design',
    description: 'Every interface is meticulously crafted with extreme attention to detail. Award-winning aesthetics that convert.',
    icon: 'design' as const,
  },
  {
    title: 'Lightning Fast',
    description: 'Optimized for 120fps. Lazy loading, code splitting, edge caching, and performance budgets baked into every project.',
    icon: 'speed' as const,
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-grade security protocols. OWASP compliant, encrypted data transmission, and regular security audits.',
    icon: 'security' as const,
  },
  {
    title: 'Rapid Deployment',
    description: 'Ship faster without compromising quality. CI/CD pipelines, automated testing, and seamless deployment workflows.',
    icon: 'automation' as const,
  },
  {
    title: 'Modern Stack',
    description: 'Future-proof architecture. Serverless functions, edge computing, progressive web apps, and cloud-native solutions.',
    icon: 'custom' as const,
  },
]

export function WhyAsyxa() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
            Why{' '}
            <span className="gradient-text">Asyxa</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We don't just build applications. We engineer digital ecosystems that dominate markets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-2xl p-8 glass-panel glow-border will-change-transform"
            >
              {/* Background gradient on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <motion.div
                  className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <AnimatedIcon type={feature.icon} className="w-7 h-7" />
                </motion.div>

                <h3 className="font-display text-2xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Subtle corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent opacity-0 rounded-2xl"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  )
}
