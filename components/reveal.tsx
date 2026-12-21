'use client'

import { motion, MotionConfig } from 'framer-motion'

// Fade-up on first view. Critically damped spring; reduced-motion users get no movement.
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', bounce: 0, duration: 0.7, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
