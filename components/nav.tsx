'use client'

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { FAQ } from '@/lib/faq'
import { PROJECTS, SERVICES } from '@/lib/site'
import { Glyph } from './glyph'
import { LangLinks, Link, useLang, usePath } from './lang'
import { ProjectArt } from './project-art'

type Tab = 'services' | 'work' | 'about' | 'faq'

export function Nav() {
  const { t, name: langName } = useLang()
  const pathname = usePath()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState<'none' | 'langs' | 'all' | Tab>('none')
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
      const button = { all: '.nav-burger', langs: '.nav-lang', services: '.nav-services' }[open as string]
      if (button) root.current?.querySelector<HTMLElement>(button)?.focus()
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

  const current = (href: string) => (pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined)
  /** Pointing at a tab with a mouse opens a small preview under it. Touch and keyboard use the tab itself. */
  const tab = (id: Tab, link: ReactNode, preview: ReactNode) => (
    <div className="nav-tab" onPointerEnter={(e: ReactPointerEvent) => e.pointerType === 'mouse' && setOpen(id)} onPointerLeave={(e: ReactPointerEvent) => e.pointerType === 'mouse' && setOpen((now) => (now === id ? 'none' : now))}>
      {link}
      {open === id && <div className="nav-mini" id={`nav-${id}`} data-tab={id}><div>{preview}</div></div>}
    </div>
  )
  const serviceCards = SERVICES.map((s) => (
    <li key={s.slug}>
      <Link href={`/${s.slug}`} className="nav-card" aria-current={current(`/${s.slug}`)} onClick={() => setOpen('none')}>
        <span className="nav-glyph" style={{ background: s.ground, color: s.dark ? '#b3acf8' : undefined }}>
          <Glyph name={s.shape} />
        </span>
        {t(s.name)}
      </Link>
    </li>
  ))
  const inServices = pathname === '/services' || SERVICES.some((s) => pathname === `/${s.slug}`)

  return (
    <>
    <div ref={top} className="nav-top" aria-hidden="true" />
    <header ref={root} className="nav" data-stuck={stuck} data-open={open === 'all' ? 'all' : 'none'}>
      <div className="nav-shell">
        <nav className="nav-bar" aria-label={t('Main')}>
          <Link href="/" className="nav-logo" aria-label={t('Asyxa, home')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" width={32} height={33} alt="" />
            <span>Asyxa</span>
          </Link>
          <div className="nav-links">
            {tab(
              'services',
              <button
                type="button"
                className="nav-link nav-services"
                aria-expanded={open === 'services'}
                aria-controls="nav-services"
                data-current={inServices}
                // A mouse has already opened it by pointing.
                onClick={(e) => setOpen(open === 'services' && (e.nativeEvent as PointerEvent).pointerType !== 'mouse' ? 'none' : 'services')}
              >
                {t('Services')}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </button>,
              <>
                <ul className="nav-grid">{serviceCards}</ul>
                <Link href="/services" className="text-link" onClick={() => setOpen('none')}>{t('See all services')}</Link>
              </>,
            )}
            {tab(
              'work',
              <Link href="/work" className="nav-link" aria-current={current('/work')}>{t('Work')}</Link>,
              <ul className="mini-work">
                {PROJECTS.map((p) => (
                  <li key={p.id}>
                    <Link href={`/work/${p.id}`} onClick={() => setOpen('none')}>
                      <span style={{ background: p.ground }}><ProjectArt p={p} /></span>
                      <strong>{p.name}</strong>
                      {t(p.kind)}
                    </Link>
                  </li>
                ))}
              </ul>,
            )}
            {tab(
              'about',
              <Link href="/about" className="nav-link" aria-current={current('/about')}>{t('How we work')}</Link>,
              <ol className="mini-steps">
                {[t('You tell us what you need'), t('We propose a way to do it'), t('We build it, quickly'), t('It goes live behind Cloudflare'), t('We look after it for three months')].map((x) => <li key={x}>{x}</li>)}
              </ol>,
            )}
            {tab(
              'faq',
              <Link href="/faq" className="nav-link" aria-current={current('/faq')}>{t('FAQ')}</Link>,
              <ul className="mini-faq">
                {FAQ.filter((f) => f.home).map((f) => <li key={f.q}>{t(f.q)}</li>)}
              </ul>,
            )}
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
        <div id="nav-panel" className="nav-panel" inert={open !== 'all'}>
          <div className="nav-panel-inner">
            <ul className="nav-grid">
              {serviceCards}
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
