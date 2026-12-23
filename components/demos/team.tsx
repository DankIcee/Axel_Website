'use client'

import { useEffect, useState } from 'react'
import { Link, useLang } from '../lang'

const ROLES = ['Odoo', 'Zoho', 'Java', 'WordPress', 'Shopify', 'AI']

export function TeamDemo() {
  const { t, locale } = useLang()
  const [team, setTeam] = useState<Record<string, number>>({ Odoo: 1, Shopify: 1 })
  const [months, setMonths] = useState(3)
  const [start, setStart] = useState<Date | null>(null)
  useEffect(() => {
    const now = new Date()
    setStart(new Date(now.getFullYear(), now.getMonth() + 1, 1))
  }, [])

  const people = ROLES.flatMap((r) => Array.from({ length: team[r] ?? 0 }, (_, i) => ({ role: r, key: `${r}-${i}` })))
  const label = (i: number) => (start ? new Date(start.getFullYear(), start.getMonth() + i, 1).toLocaleDateString(locale, { month: 'short' }) : '')
  const time = t(months === 1 ? '{n} month' : '{n} months', { n: months })
  const summary = t('{team} for {time}', { team: ROLES.filter((r) => team[r]).map((r) => `${team[r]} ${r}`).join(t(', ')), time })
  const change = (role: string, by: number) => setTeam({ ...team, [role]: Math.max(0, Math.min(3, (team[role] ?? 0) + by)) })

  return (
    <div className="team">
      <div className="team-pick">
        {ROLES.map((r) => (
          <div key={r} className="team-role">
            <span>{r}</span>
            <div className="stepper">
              <button type="button" aria-label={t('Remove one {role} developer', { role: r })} disabled={!team[r]} onClick={() => change(r, -1)}>−</button>
              <output aria-label={t('{role} developers', { role: r })}>{team[r] ?? 0}</output>
              <button type="button" aria-label={t('Add one {role} developer', { role: r })} disabled={team[r] === 3} onClick={() => change(r, 1)}>+</button>
            </div>
          </div>
        ))}
        <label className="team-months">
          <span>{time}</span>
          <input type="range" min={1} max={12} value={months} onChange={(e) => setMonths(+e.target.value)} aria-label={t('Number of months')} />
        </label>
      </div>
      <div className="team-plan">
        <div className="team-axis" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <span key={i} data-on={i < months}>{label(i)}</span>)}
        </div>
        <ul>
          {people.map((p) => (
            <li key={p.key}>
              <span style={{ width: `${(months / 12) * 100}%` }}>{p.role}</span>
            </li>
          ))}
        </ul>
        {people.length ? (
          <div className="team-sum">
            <p role="status">{summary}</p>
            <Link className="button" href={`/contact?service=developers&team=${encodeURIComponent(summary)}`}>{t('Send us this plan')}</Link>
          </div>
        ) : (
          <p className="team-empty" role="status">{t('Add a developer to start the plan.')}</p>
        )}
      </div>
    </div>
  )
}
