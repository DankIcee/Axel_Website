'use client'

import { useState, type ReactNode } from 'react'
import type { Translate } from '@/lib/i18n'
import { useLang } from '../lang'

const FEATURES: { name: string; text: string; tab?: string; view: (t: Translate) => ReactNode }[] = [
  { name: 'Shop', text: 'Browse and buy', tab: 'Shop', view: () => <div className="ph-shop"><i /><i /><i /></div> },
  { name: 'Bookings', text: 'Pick a day and time', tab: 'Book', view: (t) => <div className="ph-days">{['Mon 4', 'Tue 5', 'Wed 6', 'Thu 7'].map((d, i) => <span key={d} data-on={i === 1}>{t(d)}</span>)}</div> },
  { name: 'Payments', text: 'Pay in two taps', view: (t) => <div className="ph-pay"><span>{t('Balance due')}</span><strong>AED 180</strong><b>{t('Pay')}</b></div> },
  { name: 'Live map', text: 'Follow a delivery', tab: 'Map', view: () => <svg className="ph-map" viewBox="0 0 240 90" aria-hidden="true"><path d="M-5 60 60 40l50 25 60-40 80 10M70-5l15 100M170-5l-10 100" /><path d="M30 50 60 40l50 25 60-40" className="ph-route" /><circle cx="170" cy="25" r="8" /></svg> },
  { name: 'Chat', text: 'Talk to your team', tab: 'Chat', view: (t) => <div className="ph-chat"><span>{t('Is my order ready?')}</span><span>{t('Yes, from 4 pm today')}</span></div> },
  { name: 'Loyalty', text: 'Reward regulars', view: () => <div className="ph-stamps">{Array.from({ length: 8 }, (_, i) => <i key={i} data-on={i < 5} />)}</div> },
]

export function PhoneDemo() {
  const { t } = useLang()
  const [system, setSystem] = useState<'iPhone' | 'Android'>('iPhone')
  const [on, setOn] = useState([0, 1])
  const [push, setPush] = useState(false)
  const chosen = FEATURES.filter((_, i) => on.includes(i))
  const toggle = (i: number) => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])

  return (
    <div className="phone-demo">
      <div className="phone-pick">
        <div className="segments" role="group" aria-label={t('Phone')}>
          {(['iPhone', 'Android'] as const).map((s) => (
            <label key={s}>
              <input type="radio" name="system" checked={s === system} onChange={() => setSystem(s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
        <ul>
          {FEATURES.map((f, i) => (
            <li key={f.name}>
              <label className="switch">
                <span><strong>{t(f.name)}</strong><small>{t(f.text)}</small></span>
                <input type="checkbox" role="switch" checked={on.includes(i)} onChange={() => toggle(i)} />
              </label>
            </li>
          ))}
          <li>
            <label className="switch">
              <span><strong>{t('Notifications')}</strong><small>{t('Reach people when it matters')}</small></span>
              <input type="checkbox" role="switch" checked={push} onChange={() => setPush(!push)} />
            </label>
          </li>
        </ul>
      </div>
      <div className="phone-stage">
        <div className="phone" data-system={system}>
          <div className="phone-status"><span>9:41</span><i /></div>
          {push && <div className="ph-push"><strong>{t('Your app')}</strong><span>{t('Your table is ready')}</span></div>}
          <div className="phone-body">
            <strong className="ph-title">{t('Good morning')}</strong>
            {chosen.map((f) => (
              <section key={f.name}>
                <span>{t(f.name)}</span>
                {f.view(t)}
              </section>
            ))}
            {!chosen.length && <p>{t('Turn something on to fill the screen.')}</p>}
          </div>
          <div className="phone-tabs">
            {['Home', ...chosen.flatMap((f) => f.tab ?? [])].slice(0, 5).map((tab, i) => <span key={tab} data-on={i === 0}>{t(tab)}</span>)}
          </div>
        </div>
      </div>
    </div>
  )
}
