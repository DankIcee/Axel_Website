'use client'

import { motion } from 'framer-motion'

interface GeometricIconProps {
  type: 'cube' | 'hexagon' | 'triangle' | 'diamond' | 'circle' | 'square'
  className?: string
}

export function GeometricIcon({ type, className = "w-16 h-16" }: GeometricIconProps) {
  const icons = {
    cube: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.path
          d="M50 20 L80 35 L80 65 L50 80 L20 65 L20 35 Z"
          stroke="#6366f1"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
          d="M50 20 L50 50"
          stroke="#6366f1"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.path
          d="M20 35 L50 50"
          stroke="#6366f1"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
        <motion.path
          d="M80 35 L50 50"
          stroke="#6366f1"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        />
      </svg>
    ),
    hexagon: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.path
          d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0, rotate: 0 }}
          animate={{ pathLength: 1, rotate: 360 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="8"
          fill="#6366f1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        />
      </svg>
    ),
    triangle: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.path
          d="M50 15 L90 85 L10 85 Z"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.path
          d="M50 15 L50 85"
          stroke="#6366f1"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
      </svg>
    ),
    diamond: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.path
          d="M50 10 L90 50 L50 90 L10 50 Z"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0, scale: 0.8 }}
          animate={{ pathLength: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.path
          d="M50 10 L50 90 M10 50 L90 50"
          stroke="#6366f1"
          strokeWidth="1.5"
          opacity="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </svg>
    ),
    circle: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.circle
          cx="50"
          cy="50"
          r="35"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="20"
          stroke="#6366f1"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </svg>
    ),
    square: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <motion.rect
          x="20"
          y="20"
          width="60"
          height="60"
          stroke="#6366f1"
          strokeWidth="2.5"
          fill="none"
          initial={{ pathLength: 0, rotate: 0 }}
          animate={{ pathLength: 1, rotate: 45 }}
          transition={{ duration: 1.5 }}
        />
        <motion.rect
          x="35"
          y="35"
          width="30"
          height="30"
          fill="#6366f1"
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 45 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
      </svg>
    ),
  }

  return <div className="inline-block">{icons[type]}</div>
}
