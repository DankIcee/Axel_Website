'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const capabilities = [
  {
    label: "Speed",
    value: "120fps",
    desc: "Animations that feel native. Zero jank."
  },
  {
    label: "Quality",
    value: "100%",
    desc: "Production-ready code. Every time."
  },
  {
    label: "Security",
    value: "OWASP",
    desc: "Bank-grade encryption. Penetration tested."
  },
  {
    label: "Scale",
    value: "100K+",
    desc: "Users handled. Infrastructure that grows."
  },
  {
    label: "Stack",
    value: "2026",
    desc: "Latest frameworks. Edge computing."
  },
  {
    label: "Support",
    value: "24/7",
    desc: "Real humans. Instant response."
  },
]

export function WhyAsyxaV2() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 px-6 bg-[#0a0a0a] border-t border-zinc-800">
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
              Why Choose Us
            </span>
          </div>

          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter text-white mb-8">
            The Standard
          </h2>

          <p className="text-2xl text-zinc-400 max-w-3xl">
            We don't compete. We set the benchmark.
          </p>
        </motion.div>

        {/* Capabilities List - Vertical with large numbers */}
        <div className="space-y-px bg-zinc-800">
          {capabilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#0a0a0a] p-8 md:p-12 hover:bg-zinc-900 transition-colors duration-300 cursor-default"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* Left: Label */}
                <div className="flex-shrink-0">
                  <span className="text-sm tracking-[0.2em] uppercase text-zinc-600 group-hover:text-zinc-500 transition-colors">
                    {item.label}
                  </span>
                </div>

                {/* Center: BIG value */}
                <div className="flex-shrink-0">
                  <span className="font-display text-6xl md:text-8xl font-black text-white group-hover:text-[#6366f1] transition-colors duration-300">
                    {item.value}
                  </span>
                </div>

                {/* Right: Description */}
                <div className="flex-grow md:text-right">
                  <p className="text-lg text-zinc-400 max-w-md md:ml-auto">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Indicator */}
              <motion.div
                className="h-px bg-[#6366f1] mt-4"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-24 text-center"
        >
          <p className="text-3xl md:text-4xl font-display font-bold text-white max-w-4xl mx-auto leading-tight">
            Others build websites.{' '}
            <span className="text-[#6366f1]">We architect digital ecosystems.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
