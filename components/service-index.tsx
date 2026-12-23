'use client'

import { useState } from 'react'
import { SERVICES } from '@/lib/site'
import { Glyph } from './glyph'
import { Link, useLang } from './lang'
import { RibbonSlot } from './ribbon'

export function ServiceIndex() {
  const { t } = useLang()
  const [on, setOn] = useState<number | null>(null)
  const s = on === null ? null : SERVICES[on]
  return (
    <section className="index wrap">
      <div className="index-pin">
        <h1 className="h2">{t('Seven things we do, and the line that runs through them')}</h1>
        <RibbonSlot shape={s?.shape ?? 'logo'} face={s?.face} ground={s?.ground} dark={s?.dark} className="index-slot" />
      </div>
      <ul className="index-list" onMouseLeave={() => setOn(null)}>
        {SERVICES.map((x, i) => (
          <li key={x.slug}>
            <Link href={`/${x.slug}`} data-on={on === i} data-dim={on !== null && on !== i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <Glyph name={x.shape} className="index-glyph" />
              <span className="index-name">{t(x.name)}</span>
              <span className="index-text">{t(x.short)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
