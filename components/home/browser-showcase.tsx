'use client'

import { useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Lock } from 'lucide-react'
import { projects } from '@/lib/content'
import { cn } from '@/lib/utils'

// shortcut: illustrated UI per project, not real screenshots. Swap in <Image> once screenshots exist.
const bars = [38, 52, 44, 63, 58, 72, 66, 81, 76, 90, 84, 96]

export function BrowserShowcase() {
  const [i, setI] = useState(0)
  const p = projects[i]
  const [a, b] = p.tint

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-5xl">
        <div role="tablist" aria-label="Projects" className="mx-auto mb-6 flex w-fit max-w-full overflow-x-auto rounded-full bg-muted p-1">
          {projects.map((proj, idx) => (
            <button
              key={proj.slug}
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className="relative whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium"
            >
              {idx === i && (
                <motion.span
                  layoutId="seg"
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                  transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                />
              )}
              <span className={cn('relative', idx === i ? 'text-foreground' : 'text-foreground/60')}>{proj.title}</span>
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-[20px] border bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
          {/* window chrome */}
          <div className="flex items-center gap-3 border-b bg-muted/70 px-4 py-3">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[12px] text-muted-foreground">
              <Lock className="h-3 w-3" aria-hidden />
              asyxa.com/work/{p.slug}
            </div>
            <div className="w-[54px]" aria-hidden />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid aspect-[16/10] grid-cols-[64px_1fr] sm:grid-cols-[180px_1fr]"
              aria-label={`${p.title}: ${p.desc}`}
              role="img"
            >
              <aside className="space-y-3 border-r bg-muted/40 p-3 sm:p-5">
                <div className="h-7 w-7 rounded-lg" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
                {[70, 55, 80, 50, 65].map((w, k) => (
                  <div key={k} className="flex items-center gap-2">
                    <span className="h-3 w-3 shrink-0 rounded" style={{ background: k === 0 ? a : '#d4d4d8' }} />
                    <span className="hidden h-2 rounded-full bg-zinc-200 sm:block" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </aside>
              <div className="flex flex-col gap-3 p-4 sm:gap-5 sm:p-7">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[11px] font-medium sm:text-xs" style={{ color: a }}>{p.category}</p>
                    <p className="text-lg font-semibold tracking-tight sm:text-3xl">{p.title}</p>
                  </div>
                  <span className="hidden rounded-full px-3 py-1 text-xs font-medium text-white sm:inline" style={{ background: a }}>
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {p.tech.map((t) => (
                    <div key={t} className="rounded-xl bg-muted p-2 sm:p-4">
                      <div className="mb-2 h-1.5 w-8 rounded-full sm:w-12" style={{ background: b }} />
                      <p className="truncate text-[10px] text-muted-foreground sm:text-xs">{t}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 items-end gap-1 rounded-xl bg-muted/60 p-3 sm:gap-2 sm:p-5">
                  {bars.map((h, k) => (
                    <motion.span
                      key={k}
                      className="flex-1 rounded-t-md"
                      style={{ background: `linear-gradient(to top, ${a}, ${b})` }}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ type: 'spring', bounce: 0, duration: 0.6, delay: k * 0.02 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-center text-[15px] text-muted-foreground">{p.desc}</p>
      </div>
    </MotionConfig>
  )
}
