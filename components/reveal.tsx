import { cn } from '@/lib/utils'

// Fade-up as it scrolls into view, in CSS only (see .reveal in globals.css).
// Content is visible without JavaScript; browsers without scroll timelines just show it.
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const start = Math.round(delay * 100)
  return (
    <div className={cn('reveal', className)} style={delay ? { animationRange: `entry ${start}% entry ${start + 45}%` } : undefined}>
      {children}
    </div>
  )
}
