'use client'

import { useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { useLang } from '../lang'

const ACCENTS = [
  { name: 'Forest', value: '#1f5a45', tint: '#e2ece6' },
  { name: 'Cobalt', value: '#2340a8', tint: '#e1e7f7' },
  { name: 'Clay', value: '#a4472c', tint: '#f5e5de' },
  { name: 'Plum', value: '#6b2c63', tint: '#efe1ed' },
]
const LAYOUTS = ['Grid', 'Feature', 'List'] as const
// Sample prices set per market, not converted.
const CURRENCIES = {
  AED: [145, 220, 95, 310],
  USD: [39, 60, 26, 84],
  GBP: [32, 48, 21, 68],
  INR: [3200, 4900, 2100, 6900],
  MYR: [175, 265, 115, 375],
} as const
type Currency = keyof typeof CURRENCIES

const PRODUCTS = [
  { name: 'Tall jug', d: 'M36 18h28l-3 14c12 8 17 22 17 38 0 16-9 26-28 26S22 86 22 70c0-16 5-30 17-38Z' },
  { name: 'Table lamp', d: 'M34 14h32l16 36H18ZM46 50h8v32h14a6 6 0 0 1 6 6v4H26v-4a6 6 0 0 1 6-6h14Z' },
  { name: 'Stacking cup', d: 'M20 34h50v10h6c10 0 14 6 14 14s-5 15-16 15h-6c-3 11-11 18-23 18-16 0-25-12-25-30Z' },
  { name: 'Round vase', d: 'M42 12h16v18c18 4 28 17 28 33 0 19-14 32-36 32S14 82 14 63c0-16 10-29 28-33Z' },
]

export function ShopDemo() {
  const { t, locale } = useLang()
  const [accent, setAccent] = useState(ACCENTS[0])
  const [layout, setLayout] = useState<(typeof LAYOUTS)[number]>('Grid')
  const [currency, setCurrency] = useState<Currency>('AED')
  const [basket, setBasket] = useState(0)

  const relayout = (next: (typeof LAYOUTS)[number]) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) return setLayout(next)
    document.startViewTransition(() => flushSync(() => setLayout(next)))
  }
  const price = (i: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(CURRENCIES[currency][i])

  return (
    <div className="shop-demo">
      <div className="controls">
        <fieldset>
          <legend>{t('Colour')}</legend>
          <div className="swatches">
            {ACCENTS.map((a) => (
              <label key={a.name} title={t(a.name)}>
                <input type="radio" name="accent" checked={a === accent} onChange={() => setAccent(a)} />
                <span style={{ background: a.value }} />
                <span className="sr">{t(a.name)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t('Layout')}</legend>
          <div className="segments">
            {LAYOUTS.map((l) => (
              <label key={l}>
                <input type="radio" name="layout" checked={l === layout} onChange={() => relayout(l)} />
                <span>{t(l)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t('Currency')}</legend>
          <div className="segments">
            {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
              <label key={c}>
                <input type="radio" name="currency" checked={c === currency} onChange={() => setCurrency(c)} />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="shop" data-layout={layout} style={{ '--accent': accent.value, '--tint': accent.tint } as CSSProperties}>
        <div className="shop-bar">
          <strong>{t('Sample shop')}</strong>
          <span role="status">{basket === 0 ? t('Basket is empty') : t('{n} in basket', { n: basket })}</span>
        </div>
        <ul className="shop-items">
          {PRODUCTS.map((p, i) => (
            <li key={p.name} style={{ viewTransitionName: `item-${i}` }}>
              <div className="shop-pic">
                <svg viewBox="0 0 100 108" aria-hidden="true">
                  <path d={p.d} />
                  <path d={p.d} className="shop-shade" />
                </svg>
              </div>
              <div className="shop-info">
                <span>{t(p.name)}</span>
                <span>{price(i)}</span>
              </div>
              <button type="button" onClick={() => setBasket((n) => n + 1)} aria-label={t('Add {name} to basket', { name: t(p.name) })}>
                {t('Add')}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
