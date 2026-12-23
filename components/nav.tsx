'use client'

import { useEffect, useRef, useState } from 'react'
import { SERVICES } from '@/lib/site'
import { Glyph } from './glyph'
import { LangLinks, Link, useLang, usePath } from './lang'

export function Nav() {
  const { t, name: langName } = useLang()
  const pathname = usePath()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState<'none' | 'services' | 'langs' | 'all'>('none')
  const root = useRef<HTMLElement>(null)
  /** Covers the first 40px of the page; the bar changes once it has scrolled away. */
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => setOpen('none'), [pathname])

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting))
    seen.observe(top.current!)
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    if (open === 'none') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen('none')
      root.current?.querySelector<HTMLElement>({ all: '.nav-burger', langs: '.nav-lang', services: '.nav-services' }[open])?.focus()
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen('none')
    }
    const onFocus = (e: FocusEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen('none')
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onDown)
    addEventListener('focusin', onFocus)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onDown)
      removeEventListener('focusin', onFocus)
    }
  }, [open])

  const current = (href: string) => (pathname === href ? 'page' : undefined)
  const inServices = pathname === '/services' || SERVICES.some((s) => pathname === `/${s.slug}`)

  return (
    <>
    <div ref={top} className="nav-top" aria-hidden="true" />
    <header ref={root} className="nav" data-stuck={stuck} data-open={open === 'langs' ? 'none' : open}>
      <div className="nav-shell">
        <nav className="nav-bar" aria-label={t('Main')}>
          <Link href="/" className="nav-logo" aria-label={t('Asyxa, home')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" width={32} height={33} alt="" />
            <span>Asyxa</span>
          </Link>
          <div className="nav-links">
            <button
              type="button"
              className="nav-link nav-services"
              aria-expanded={open === 'services'}
              aria-controls="nav-panel"
              data-current={inServices}
              onClick={() => setOpen(open === 'services' ? 'none' : 'services')}
            >
              {t('Services')}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>
            <Link href="/work" className="nav-link" aria-current={current('/work')}>
              {t('Work')}
            </Link>
            <Link href="/about" className="nav-link" aria-current={current('/about')}>
              {t('How we work')}
            </Link>
            <Link href="/faq" className="nav-link" aria-current={current('/faq')}>
              {t('FAQ')}
            </Link>
            <div className="nav-langs">
              <button type="button" className="nav-link nav-lang" aria-expanded={open === 'langs'} aria-label={t('Language: {name}', { name: langName })} onClick={() => setOpen(open === 'langs' ? 'none' : 'langs')}>
                <svg viewBox="0 0 20 20" className="nav-globe" aria-hidden="true">
                  <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM2.5 10h15M10 2c-5 5-5 11 0 16 5-5 5-11 0-16Z" />
                </svg>
              </button>
              {open === 'langs' && <LangLinks />}
            </div>
          </div>
          <Link href="/contact" className="button nav-cta" aria-current={current('/contact')}>
            {t('Start a project')}
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-label={open === 'all' ? t('Close menu') : t('Open menu')}
            aria-expanded={open === 'all'}
            aria-controls="nav-panel"
            onClick={() => setOpen(open === 'all' ? 'none' : 'all')}
          >
            <span />
            <span />
          </button>
        </nav>
        <div id="nav-panel" className="nav-panel" inert={open === 'none' || open === 'langs'}>
          <div className="nav-panel-inner">
            <ul className="nav-grid">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="nav-card" aria-current={current(`/${s.slug}`)} onClick={() => setOpen('none')}>
                    <span className="nav-glyph" style={{ background: s.ground, color: s.dark ? '#b3acf8' : undefined }}>
                      <Glyph name={s.shape} />
                    </span>
                    {t(s.name)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="nav-card nav-all" aria-current={current('/services')} onClick={() => setOpen('none')}>
                  {t('See all services')}
                </Link>
              </li>
            </ul>
            <div className="nav-more">
              <Link href="/work" className="only-small" onClick={() => setOpen('none')}>
                {t('Work')}
              </Link>
              <Link href="/about" className="only-small" onClick={() => setOpen('none')}>
                {t('How we work')}
              </Link>
              <Link href="/faq" className="only-small" onClick={() => setOpen('none')}>
                {t('FAQ')}
              </Link>
              <Link href="/book" className="only-small" onClick={() => setOpen('none')}>
                {t('Book a call')}
              </Link>
              <Link href="/contact" className="only-small" onClick={() => setOpen('none')}>
                {t('Start a project')}
              </Link>
              <LangLinks className="only-small" />
            </div>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}
