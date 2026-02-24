'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GeometricIcon } from '@/components/ui/geometric-icon'

const services = [
  {
    num: "01",
    icon: 'cube' as const,
    title: 'Web Applications',
    desc: 'Next.js, React, TypeScript. Enterprise-grade performance.',
    tags: ['Next.js', 'React', 'TypeScript'],
  },
  {
    num: "02",
    icon: 'hexagon' as const,
    title: 'Mobile Apps',
    desc: 'React Native. Native performance, cross-platform reach.',
    tags: ['React Native', 'iOS', 'Android'],
  },
  {
    num: "03",
    icon: 'triangle' as const,
    title: 'WordPress Sites',
    desc: 'Headless CMS. Custom themes. Blazing fast.',
    tags: ['WordPress', 'Headless', 'Custom'],
  },
  {
    num: "04",
    icon: 'diamond' as const,
    title: 'Framer Sites',
    desc: 'Interaction-rich. Pixel-perfect. Award-winning.',
    tags: ['Framer', 'No-code', 'Design'],
  },
  {
    num: "05",
    icon: 'circle' as const,
    title: 'AI Apps',
    desc: 'OpenClaw, Opus 4.6, GPT 5.2. Custom models. Real intelligence.',
    tags: ['OpenClaw', 'Opus 4.6', 'GPT 5.2'],
  },
  {
    num: "06",
    icon: 'square' as const,
    title: 'Automation',
    desc: 'Scripts, APIs, workflows. Save thousands of hours.',
    tags: ['Python', 'APIs', 'Workflows'],
  },
]

export function ServicesV2() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-[#6366f1]" />
            <span className="text-sm tracking-[0.2em] uppercase text-zinc-500">
              What We Do
            </span>
          </div>

          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter text-white">
            Services
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                group relative bg-[#0a0a0a] p-12 transition-colors duration-300 hover:bg-zinc-900
                ${index === 0 ? 'md:col-span-2' : ''}
                ${index === services.length - 1 && services.length % 2 !== 0 ? 'md:col-span-2' : ''}
              `}
            >
              {/* Number */}
              <div className="text-9xl font-black text-zinc-900 absolute top-4 right-8 group-hover:text-zinc-800 transition-colors">
                {service.num}
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-8">
                  <GeometricIcon type={service.icon} className="w-20 h-20" />
                </div>

                {/* Content */}
                <h3 className="text-4xl font-bold text-white mb-4 font-display">
                  {service.title}
                </h3>

                <p className="text-lg text-zinc-400 mb-8 max-w-md">
                  {service.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 border border-zinc-800 text-xs text-zinc-500 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover indicator */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-[#6366f1]"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
