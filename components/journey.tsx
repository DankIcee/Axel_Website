'use client'

import { useEffect, useRef } from 'react'
import { Glyph } from './glyph'
import { useLang } from './lang'
import type { ShapeName } from '@/lib/shapes'

const STEPS: { shape: ShapeName; ground: string; name: string; text: string; you: string }[] = [
  { shape: 'contact', ground: '#dcd8f6', name: 'You tell us what you need', text: 'In your own words. You do not have to know which platform or technology is right.', you: 'A few lines about the project' },
  { shape: 'ai', ground: '#d2e7e3', name: 'We propose a way to do it', text: 'What we would build, what we would build it on, when it will be ready and what it takes.', you: 'Your questions, and a yes when it feels right' },
  { shape: 'work', ground: '#f2e5c6', name: 'We build it, quickly', text: 'Quick turnaround is one of our promises, so work starts as soon as we agree.', you: 'Your logo, your texts, and your opinion' },
  { shape: 'websites', ground: '#d3e2f4', name: 'It goes live behind Cloudflare', text: 'Every application we launch gets Cloudflare security, free.', you: 'A final look before we open the doors' },
  { shape: 'about', ground: '#f1dbe4', name: 'We look after it for three months', text: 'The warranty begins on launch day and is exclusive to Asyxa.', you: 'Tell us when something is not right' },
]

/** Scrolling down moves the project forward. On touch screens it is a row to swipe. */
export function Journey() {
  const { t, dir } = useLang()
  const way = dir === 'rtl' ? 1 : -1
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = section.current!
    const row = track.current!
    const fill = bar.current!
    const mode = matchMedia('(min-width: 961px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)')
    let travel = 0
    let top = 0
    // Scrolling only writes a transform; everything that needs measuring is measured on resize.
    const move = () => {
      if (!travel) return
      const moved = Math.max(0, Math.min(travel, scrollY - top))
      row.style.transform = `translate3d(${way * moved}px, 0, 0)`
      fill.style.transform = `translateX(${way * (94 - (moved / travel) * 94)}%)`
    }
    const measure = () => {
      travel = mode.matches ? row.scrollWidth - innerWidth : 0
      el.style.height = travel ? `${innerHeight + travel}px` : ''
      if (!travel) row.style.transform = ''
      top = el.getBoundingClientRect().top + scrollY
      move()
    }
    const watch = new ResizeObserver(measure)
    watch.observe(document.body)
    addEventListener('resize', measure)
    addEventListener('scroll', move, { passive: true })
    return () => {
      watch.disconnect()
      removeEventListener('resize', measure)
      removeEventListener('scroll', move)
    }
  }, [way])

  return (
    <section ref={section} className="journey">
      <div className="journey-pin">
        <h2 className="h2 wrap">{t('One project, from first message to last check')}</h2>
        <ol ref={track} className="journey-track">
          {STEPS.map((s) => (
            <li key={s.name} style={{ background: s.ground }}>
              <Glyph name={s.shape} />
              <div>
                <h3>{t(s.name)}</h3>
                <p>{t(s.text)}</p>
              </div>
              <p className="journey-you"><strong>{t('From you')}</strong>{t(s.you)}</p>
            </li>
          ))}
        </ol>
        <div className="journey-bar" aria-hidden="true"><i ref={bar} /></div>
      </div>
    </section>
  )
}
