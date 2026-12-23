'use client'

import { useState } from 'react'
import { SERVICES } from '@/lib/site'
import { Link, useLang } from './lang'
import { RibbonSlot } from './ribbon'

/** Pick a need and the ribbon, the background and the buttons follow. */
export function Hero() {
  const { t } = useLang()
  const [on, setOn] = useState<number | null>(null)
  const s = on === null ? null : SERVICES[on]
  return (
    <section className="hero wrap">
      <RibbonSlot shape={s?.shape ?? 'logo'} face={s?.face} ground={s?.ground} dark={s?.dark} className="hero-slot" />
      <div className="hero-copy">
        <h1 className="hero-title">
          <span><span>{t('Software that')}</span></span>{' '}
          <span><span>{t('takes the shape')}</span></span>{' '}
          <span><span>{t('of your business')}</span></span>
        </h1>
        <div className="hero-pick">
          <p id="need">{t('I need')}</p>
          <div role="group" aria-labelledby="need">
            {SERVICES.map((x, i) => (
              <button key={x.slug} type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)}>
                {t(x.need)}
              </button>
            ))}
          </div>
        </div>
        <div className="hero-foot">
          <p className="lead" aria-live="polite">
            {t(s ? s.short : 'Asyxa builds websites, apps, ERP and CRM systems, and custom software for companies in the UAE, USA, UK, India, Malaysia and beyond.')}
          </p>
          <div className="actions">
            <Link href={s ? `/contact?service=${s.slug}` : '/contact'} className="button">{t('Start a project')}</Link>
            <Link href={s ? `/${s.slug}` : '/services'} className="button button-quiet">{s ? t('See how it works') : t('See what we build')}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
