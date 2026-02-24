'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  title: string
  description: string
  category: string
  image: string
  tags: string[]
  className?: string
  index: number
}

export function ProjectCard({
  title,
  description,
  category,
  image,
  tags,
  className,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={cn(
        'group relative overflow-hidden rounded-3xl',
        'glass-panel glow-border',
        'transition-all duration-500 ease-out',
        className
      )}
    >
      {/* Image container */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/20"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        <motion.div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${image})`,
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

        {/* Category badge */}
        <div className="absolute top-6 left-6">
          <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-sm text-primary text-sm font-medium">
            {category}
          </span>
        </div>

        {/* Hover arrow */}
        <motion.div
          initial={{ opacity: 0, x: -10, y: 10 }}
          whileHover={{ opacity: 1, x: 0, y: 0 }}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowUpRight className="w-6 h-6 text-primary-foreground" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative p-8">
        <h3 className="font-display text-3xl font-bold mb-3 text-foreground group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full bg-secondary border border-border text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  )
}
