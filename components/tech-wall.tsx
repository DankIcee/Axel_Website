'use client'

import { useState } from 'react'
import { TECH } from '@/lib/tech'
import { useLang } from './lang'
import { Brand } from './tech-list'

const everything = TECH.flatMap((g) => g.items.map(([name, icon]) => ({ name, icon, group: g })))

export function TechWall() {
  const { t: tr } = useLang()
  const [group, setGroup] = useState(TECH[0].id)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = q ? everything.filter((t) => `${t.name} ${t.group.name} ${tr(t.group.name)}`.toLowerCase().includes(q)) : everything.filter((t) => t.group.id === group)

  return (
    <div className="wall">
      <div className="wall-side">
        <label className="wall-search">
          <span className="sr">{tr('Search technologies')}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3Zm4.5 10.5L17 17" /></svg>
          <input type="search" placeholder={tr('Search, for example Odoo')} value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="wall-groups" role="group" aria-label={tr('Type of technology')}>
          {TECH.map((g) => (
            <button key={g.id} type="button" aria-pressed={!q && g.id === group} onClick={() => (setGroup(g.id), setQuery(''))}>
              {tr(g.name)}
              <span>{g.items.length}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="wall-items" key={q || group}>
        {shown.map((t, i) => (
          <li key={`${t.group.id}-${t.name}`} style={{ animationDelay: `${Math.min(i, 20) * 18}ms` }}>
            {t.icon ? <Brand icon={t.icon} /> : <i aria-hidden="true">{t.name[0]}</i>}
            <bdi>{t.name}</bdi>
          </li>
        ))}
      </ul>
      <p className="wall-none" role="status">
        {q && !shown.length && tr('“{query}” is not on the list yet. Ask us about it, we have probably worked with something close.', { query: query.trim() })}
      </p>
    </div>
  )
}
