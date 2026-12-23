'use client'

import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { useLang } from '../lang'

const STAGES = ['New', 'Talking', 'Proposal', 'Won']
const DEALS = [
  { id: 'a', name: 'Harbour Café', what: 'New branch fit-out', value: 18000, stage: 0 },
  { id: 'b', name: 'Lindqvist Dental', what: 'Yearly contract', value: 9600, stage: 0 },
  { id: 'c', name: 'Orchard School', what: 'Furniture order', value: 32500, stage: 1 },
  { id: 'd', name: 'Meridian Hotel', what: 'Forty rooms', value: 74000, stage: 1 },
  { id: 'e', name: 'Tariq & Sons', what: 'Warehouse racks', value: 21400, stage: 2 },
  { id: 'f', name: 'Bluebird Studio', what: 'Reception desk', value: 5200, stage: 3 },
]
const money = (n: number) => `$${n.toLocaleString('en')}`

export function PipelineDemo() {
  const { t } = useLang()
  const [deals, setDeals] = useState(DEALS)
  const [over, setOver] = useState<number | null>(null)
  const columns = useRef<(HTMLElement | null)[]>([])
  const cards = useRef(new Map<string, HTMLElement>())
  const before = useRef(new Map<string, DOMRect>())
  const drag = useRef<{ id: string; x: number; y: number } | null>(null)

  /** Remember where cards are, change stage, then glide each card from its old place. */
  const move = (id: string, stage: number) => {
    before.current = new Map([...cards.current].map(([k, el]) => [k, el.getBoundingClientRect()]))
    setDeals((all) => {
      const deal = all.find((d) => d.id === id)!
      return deal.stage === stage ? [...all] : [...all.filter((d) => d.id !== id), { ...deal, stage }]
    })
  }

  useLayoutEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    for (const [id, was] of before.current) {
      const el = cards.current.get(id)
      if (!el) continue
      el.style.transform = ''
      const is = el.getBoundingClientRect()
      const dx = was.left - is.left
      const dy = was.top - is.top
      if (still || (!dx && !dy)) continue
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' })
    }
    before.current.clear()
  }, [deals])

  const columnAt = (x: number) =>
    columns.current.findIndex((c) => {
      const r = c!.getBoundingClientRect()
      return x >= r.left - 8 && x <= r.right + 8
    })

  const down = (e: PointerEvent<HTMLElement>, id: string) => {
    // Touch scrolls the board; cards there move with their button.
    if (e.pointerType === 'touch' || e.button !== 0 || (e.target as HTMLElement).closest('button')) return
    drag.current = { id, x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.dataset.drag = 'true'
  }
  const slide = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current) return
    e.currentTarget.style.transform = `translate(${e.clientX - drag.current.x}px, ${e.clientY - drag.current.y}px) rotate(1.5deg)`
    setOver(columnAt(e.clientX))
  }
  const drop = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current) return
    const { id } = drag.current
    const to = e.type === 'pointerup' ? columnAt(e.clientX) : -1
    drag.current = null
    delete e.currentTarget.dataset.drag
    setOver(null)
    move(id, to < 0 ? deals.find((d) => d.id === id)!.stage : to)
  }

  return (
    <div>
      <div className="board" tabIndex={0} role="group" aria-label={t('Sample sales pipeline')}>
        {STAGES.map((stage, i) => {
          const list = deals.filter((d) => d.stage === i)
          return (
            <section key={stage} ref={(el) => void (columns.current[i] = el)} className="col" data-over={over === i} data-won={i === 3} aria-label={t(stage)}>
              <header>
                <h3>{t(stage)}</h3>
                <strong>{money(list.reduce((sum, d) => sum + d.value, 0))}</strong>
              </header>
              <ul>
                {list.map((d) => (
                  <li
                    key={d.id}
                    ref={(el) => void (el ? cards.current.set(d.id, el) : cards.current.delete(d.id))}
                    className="deal"
                    onPointerDown={(e) => down(e, d.id)}
                    onPointerMove={slide}
                    onPointerUp={drop}
                    onPointerCancel={drop}
                  >
                    <strong>{t(d.name)}</strong>
                    <span>{t(d.what)}</span>
                    <div>
                      <span>{money(d.value)}</span>
                      <button type="button" aria-label={t('Move {name} to {stage}', { name: t(d.name), stage: t(STAGES[(i + 1) % 4]) })} onClick={() => move(d.id, (i + 1) % 4)}>
                        {i === 3 ? t('Reopen') : t('To {stage}', { stage: t(STAGES[i + 1]) })}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <p className="demo-note">{t('Sample data. The companies are made up.')}</p>
    </div>
  )
}
