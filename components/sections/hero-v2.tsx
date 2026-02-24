'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

export function HeroV2() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Large typographic statement */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 px-6 py-32 max-w-[1600px] mx-auto w-full"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-2 h-2 rounded-full bg-[#6366f1]" />
          <span className="text-sm tracking-[0.2em] uppercase text-zinc-500">
            Premium Development
          </span>
        </motion.div>

        {/* Main headline - Ultra bold, no gradients */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-[clamp(3rem,12vw,14rem)] font-black leading-[0.85] tracking-tighter mb-12"
        >
          <span className="block text-white">WE BUILD</span>
          <span className="block text-white">WHAT</span>
          <span className="block text-[#6366f1]">WORKS</span>
        </motion.h1>

        {/* Subtitle - Clean, no fluff */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-2xl text-zinc-400 font-light leading-relaxed">
            Enterprise-grade applications. Zero compromise on speed, design, or functionality.
          </p>
        </motion.div>

        {/* CTA - Bold, simple */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center gap-6"
        >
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

          <Link href="/portfolio">
            <motion.button
              whileHover={{ x: 4 }}
              className="text-zinc-400 hover:text-white transition-colors text-lg flex items-center gap-2"
            >
              View Work
              <span className="text-2xl">→</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Bottom metrics - Clean numbers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-12 left-6 right-6 grid grid-cols-4 gap-8 border-t border-zinc-800 pt-8 max-w-[1600px]"
        >
          {[
            { num: "50+", label: "Projects" },
            { num: "$2M+", label: "Revenue Generated" },
            { num: "98%", label: "Client Retention" },
            { num: "24/7", label: "Support" },
          ].map((stat, i) => (
            <div key={i} className="text-left">
              <div className="text-4xl font-bold text-white mb-1">{stat.num}</div>
              <div className="text-sm text-zinc-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Minimal background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-zinc-800 rotate-45" />
        <div className="absolute top-1/3 right-1/3 w-72 h-72 border border-zinc-800 rotate-12" />
      </div>
    </section>
  )
}
