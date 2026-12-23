'use client'

import { useState } from 'react'
import { PROJECTS } from '@/lib/site'
import { pick } from '@/lib/tech'
import { Link, useLang } from './lang'
import { ProjectArt } from './project-art'
import { TechList } from './tech-list'

const FILTERS = ['All', 'Completed', 'Under development'] as const

export function WorkList() {
  const { t } = useLang()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const shown = PROJECTS.filter((p) => filter === 'All' || p.status === filter)
  return (
    <>
      <div className="segments work-filter" role="group" aria-label={t('Project status')}>
        {FILTERS.map((f) => (
          <label key={f}>
            <input type="radio" name="status" checked={f === filter} onChange={() => setFilter(f)} />
            <span>{t(f)}</span>
          </label>
        ))}
      </div>
      <div className="cases">
        {shown.map((p) => (
          <article key={p.id} className="case">
            <div className="case-art" style={{ background: p.ground }}>
              <ProjectArt p={p} morph />
            </div>
            <div className="case-copy">
              <div>
                <h2 className="h2"><Link href={`/work/${p.id}`}>{p.name}</Link></h2>
                <span className="status" data-status={p.status}>{t(p.status)}</span>
              </div>
              <p className="case-kind">{t(p.kind)}</p>
              <p>{t(p.text)}</p>
              <TechList items={pick(...p.tech).map(([name, icon]) => [t(name), icon])} />
            </div>
          </article>
        ))}
        {filter !== 'Completed' && (
          <article className="building">
            <div className="building-art" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div>
              <span className="status" data-status="Under development">{t('Under development')}</span>
              <h2 className="h2">{t('On the workbench')}</h2>
              <p>{t('Projects we are still building stay unnamed until their owners are ready to show them. They join this page when they launch.')}</p>
              <Link href="/contact" className="text-link">{t('Put yours here')}</Link>
            </div>
          </article>
        )}
      </div>
      {filter !== 'Under development' && <p className="demo-note">{t('Naas Trading is shown as a drawing, not a screenshot.')}</p>}
    </>
  )
}
