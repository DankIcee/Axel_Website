'use client'

import { useEffect, useState } from 'react'

import { useLang } from './lang'

const PLACES = [
  { name: 'USA', city: 'New York', zone: 'America/New_York' },
  { name: 'UK', city: 'London', zone: 'Europe/London' },
  { name: 'UAE', city: 'Dubai', zone: 'Asia/Dubai' },
  { name: 'India', city: 'Mumbai', zone: 'Asia/Kolkata' },
  { name: 'Malaysia', city: 'Kuala Lumpur', zone: 'Asia/Kuala_Lumpur' },
]

const read = (now: Date, timeZone: string) => {
  const text = now.toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' })
  const [h, m] = text.split(':').map(Number)
  return { text, day: (h * 60 + m) / 1440 }
}

export function Clocks() {
  const { t: tr } = useLang()
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(id)
  }, [])
  return (
    <ul className="clocks">
      {PLACES.map((p) => {
        const t = now && read(now, p.zone)
        return (
          <li key={p.name}>
            <span className="clock-name">{tr(p.name)}</span>
            <span className="clock-day" aria-hidden="true">{t && <i style={{ insetInlineStart: `${t.day * 100}%` }} />}</span>
            <span className="clock-time">{t ? t.text : '--:--'}<small>{tr(p.city)}</small></span>
          </li>
        )
      })}
    </ul>
  )
}
