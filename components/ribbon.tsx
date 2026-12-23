'use client'

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Ribbon, type Slot } from '@/lib/ribbon'
import type { ShapeName } from '@/lib/shapes'
import { Glyph } from './glyph'

const RibbonContext = createContext<Ribbon | null>(null)

export function RibbonProvider({ children }: { children: ReactNode }) {
  const back = useRef<HTMLDivElement>(null)
  const [ribbon, setRibbon] = useState<Ribbon | null>(null)

  useEffect(() => {
    const root = document.documentElement
    let engine: Ribbon
    try {
      engine = new Ribbon(matchMedia('(prefers-reduced-motion: reduce)').matches, (slot) => {
        // Plain backgrounds, because a variable on <html> would restyle the whole page.
        back.current!.style.backgroundColor = slot.ground
        root.style.backgroundColor = slot.ground // colours the strips behind Safari's bars
        const tone = slot.dark ? 'dark' : 'light'
        if (root.dataset.tone !== tone) root.dataset.tone = tone
      })
    } catch {
      return // No WebGL: the flat glyphs inside each slot stay visible instead.
    }
    root.dataset.ribbon = 'on'
    setRibbon(engine)
    return () => {
      engine.destroy()
      delete root.dataset.ribbon
    }
  }, [])

  return (
    <RibbonContext value={ribbon}>
      <div ref={back} className="ground" aria-hidden="true" />
      {children}
    </RibbonContext>
  )
}

type SlotProps = {
  shape: ShapeName
  /** Shows the developers' portraits in place of the ribbon. */
  face?: boolean
  /** Page background while this slot holds the ribbon. */
  ground?: string
  dark?: boolean
  priority?: number
  className?: string
}

export function RibbonSlot({ shape, face = false, ground = 'var(--fog)', dark = false, priority = 0, className = '' }: SlotProps) {
  const ribbon = useContext(RibbonContext)
  const el = useRef<HTMLDivElement>(null)
  const slot = useRef<Slot | null>(null)

  // A layout effect, so the ribbon can note where it was before the page is taken away.
  useLayoutEffect(() => {
    if (!ribbon) return
    slot.current = { el: el.current!, shape, ground, dark, priority }
    return ribbon.add(slot.current)
    // The next effect keeps the slot's shape and colours current.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ribbon])

  useEffect(() => {
    if (!slot.current) return
    Object.assign(slot.current, { shape, ground, dark, priority })
    ribbon?.wake()
  }, [ribbon, shape, ground, dark, priority])

  return (
    <div ref={el} className={`slot ${className}`} data-face={face} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {face ? <img src="/portraits.webp?v=2" width={1240} height={695} alt="" className="slot-face" /> : <Glyph name={shape} className="slot-flat" />}
    </div>
  )
}
