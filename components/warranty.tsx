'use client'

import { useEffect, useRef, useState } from 'react'
import { useLang } from './lang'
import { addMonths, warrantyMonths } from '@/lib/warranty'

export function Warranty() {
  const { t, locale } = useLang()
  const long = (d: Date) => d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
  // Set after load, because the page is built ahead of time and "today" is the visitor's.
  const [today, setToday] = useState<Date | null>(null)
  const [seen, setSeen] = useState(false)
  const grid = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setToday(new Date())
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 })
    io.observe(grid.current!)
    return () => io.disconnect()
  }, [])

  const months = today ? warrantyMonths(today) : []
  let covered = 0

  return (
    <section className="warranty">
      <div className="wrap warranty-in">
        <div className="warranty-copy">
          <h2 className="h1">{t('Three months of warranty on everything we launch')}</h2>
          <p className="lead">
            {today ? (
              <>
                {t('If your project went live today, we would be looking after it until')} <strong>{long(addMonths(today, 3))}</strong>.
              </>
            ) : (
              t('Your project goes live and we keep looking after it for three more months.')
            )}{' '}
            {t('It is exclusive to Asyxa.')}
          </p>
        </div>
        <div ref={grid} className="cal" data-seen={seen} aria-hidden="true">
          {months.map((m) => (
            <div key={+m.first} className="cal-month">
              <p>{m.first.toLocaleDateString(locale, { month: 'long' })}</p>
              <div className="cal-days">
                {m.days.map((d) => (
                  <span
                    key={d.n}
                    data-covered={d.covered}
                    data-edge={d.launch || d.end}
                    style={{
                      gridColumnStart: d.n === 1 ? m.lead + 1 : undefined,
                      transitionDelay: d.covered ? `${covered++ * 11}ms` : undefined,
                    }}
                  >
                    {d.n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
