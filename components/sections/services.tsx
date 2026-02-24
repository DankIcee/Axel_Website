'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { AnimatedIcon } from '@/components/ui/animated-icon'

const services = [
  {
    icon: 'wordpress' as const,
    title: 'WordPress Websites',
    description: 'Enterprise-grade WordPress solutions with custom themes, headless CMS architecture, and blazing-fast performance optimization.',
    tech: ['Headless WP', 'Custom Themes', 'WooCommerce'],
  },
  {
    icon: 'design' as const,
    title: 'Framer Websites',
    description: 'Stunning, interaction-rich websites built in Framer with seamless animations and pixel-perfect responsive design.',
    tech: ['Framer', 'Interactions', 'CMS Integration'],
  },
  {
    icon: 'code' as const,
    title: 'Custom Coded Applications',
    description: 'Bespoke web and mobile applications built from scratch with modern frameworks, scalable architecture, and clean code.',
    tech: ['React', 'Next.js', 'React Native', 'Node.js'],
  },
  {
    icon: 'ai' as const,
    title: 'AI Applications',
    description: 'Intelligent applications powered by GPT-4, Claude, custom ML models, vector databases, and advanced AI integrations.',
    tech: ['OpenAI', 'LangChain', 'Pinecone', 'Fine-tuning'],
  },
  {
    icon: 'automation' as const,
    title: 'Automation Scripts',
    description: 'Custom automation workflows, API integrations, data pipelines, and intelligent bots that streamline your operations.',
    tech: ['Python', 'n8n', 'Zapier', 'Custom APIs'],
  },
  {
    icon: 'custom' as const,
    title: 'Full-Stack Ecosystems',
    description: 'End-to-end digital platforms combining web apps, mobile apps, admin dashboards, and backend infrastructure.',
    tech: ['Microservices', 'Cloud', 'DevOps', 'CI/CD'],
  },
]

export function Services() {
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
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6"
          >
            Our Services
          </motion.span>

          <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
            What We{' '}
            <span className="gradient-text">
              Build
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From no-code platforms to custom AI solutions, we architect digital experiences across the entire technology spectrum.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-2xl p-8 glass-panel glow-border"
            >
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />

              <div className="relative z-10">
                {/* Custom animated icon */}
                <motion.div
                  className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <AnimatedIcon type={service.icon} className="w-8 h-8" />
                </motion.div>

                <h3 className="font-display text-2xl font-semibold mb-3 text-foreground">
                  {service.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2">
                  {service.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="px-3 py-1 rounded-full bg-secondary border border-border text-xs font-medium text-muted-foreground"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Subtle corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent opacity-0 rounded-2xl"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  )
}
