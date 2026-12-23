'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { SERVICES } from '@/lib/site'
import { pick } from '@/lib/tech'
import { Link, useLang } from './lang'
import { RibbonSlot } from './ribbon'
import { TechList } from './tech-list'

/** The ribbon holds still while the services scroll past, and reshapes for each. On phones they are plain cards. */
export function ServiceStage() {
  const { t } = useLang()
  const steps = useRef<(HTMLElement | null)[]>([])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (matchMedia('(max-width: 820px)').matches) return
    new Image().src = '/portraits.webp?v=2' // ready before the last step asks for it
    const crossing = new Set<number>()
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = steps.current.indexOf(e.target as HTMLElement)
          if (e.isIntersecting) crossing.add(i)
          else crossing.delete(i)
        }
        if (crossing.size) setIndex(Math.max(...crossing))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    steps.current.forEach((el) => el && seen.observe(el))
    return () => seen.disconnect()
  }, [])

  const now = SERVICES[index]
  return (
    <section className="stage wrap" aria-label={t('What we build')}>
      <div className="stage-pin">
        <RibbonSlot shape={now.shape} face={now.face} ground={now.ground} dark={now.dark} priority={1} still className="stage-slot" />
        <div className="stage-dots" aria-hidden="true">
          {SERVICES.map((s, i) => (
            <span key={s.slug} data-on={i === index} />
          ))}
        </div>
      </div>
      <div className="stage-steps">
        {SERVICES.map((s, i) => (
          <article key={s.slug} ref={(el) => void (steps.current[i] = el)} className="step" data-on={i === index} data-dark={s.dark} style={{ '--card': s.ground } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.face ? '/portraits.webp?v=2' : `/shapes/${s.shape}.webp`} width={420} height={420} alt="" loading="lazy" className="step-still" />
            <div>
            <h2 className="h1">{t(s.name)}</h2>
            <p className="lead">{t(s.short)}</p>
            {s.chips.length > 0 && <TechList items={pick(...s.chips)} />}
            <Link href={`/${s.slug}`} className="button button-quiet" aria-label={t('More about {name}', { name: t(s.name) })}>
              {t('More about this')}
            </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
