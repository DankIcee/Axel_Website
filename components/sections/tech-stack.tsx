'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const techStack = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Framer Motion', category: 'Animation' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'AI/ML' },
  { name: 'GPT-4', category: 'AI' },
  { name: 'Claude', category: 'AI' },
  { name: 'Vercel', category: 'Hosting' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Supabase', category: 'Database' },
  { name: 'Prisma', category: 'ORM' },
  { name: 'Three.js', category: '3D' },
  { name: 'GSAP', category: 'Animation' },
]

export function TechStack() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6"
          >
            Technology Stack
          </motion.span>

          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Powered by{' '}
            <span className="gradient-text">
              Cutting-Edge Tech
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We leverage the latest and most powerful technologies to build uncompromising digital experiences.
          </p>
        </motion.div>

        {/* Floating tech badges */}
        <div className="relative h-[400px] md:h-[500px]">
          {techStack.map((tech, index) => {
            const angle = (index / techStack.length) * 2 * Math.PI
            const radius = 180 + (index % 3) * 40
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={inView ? {
                  opacity: 1,
                  scale: 1,
                  x,
                  y,
                } : {}}
                transition={{
                  duration: 0.8,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{
                  scale: 1.15,
                  zIndex: 10,
                  transition: { duration: 0.2 }
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
              >
                <div className="group relative">
                  <motion.div
                    className="px-4 py-2 rounded-lg glass-panel border border-border backdrop-blur-sm cursor-pointer"
                    whileHover={{ y: -4 }}
                  >
                    <div className="font-display font-semibold text-sm text-foreground">
                      {tech.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {tech.category}
                    </div>
                  </motion.div>

                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-primary/20 blur-xl opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            )
          })}

          {/* Center logo/text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <div className="w-24 h-24 rounded-full glass-panel border-2 border-primary/30 flex items-center justify-center">
              <span className="font-display text-2xl font-bold gradient-text">
                Asyxa
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  )
}
