'use client'

import { useState } from 'react'
import { PROJECTS, type Service } from '@/lib/site'
import { Link, useLang } from './lang'
import { ProjectArt } from './project-art'

/** All projects, or those of one service. */
export function WorkPanels({ service }: { service?: Service['slug'] }) {
  const { t } = useLang()
  const [open, setOpen] = useState(0)
  return (
    <div className="panels">
      {PROJECTS.filter((p) => !service || p.service === service).map((p, i) => (
        <article key={p.id} className="panel" data-open={i === open} style={{ background: p.ground }} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
          <ProjectArt p={p} morph />
          <div className="panel-copy">
            <h3>
              <button type="button" aria-expanded={i === open} aria-controls={`panel-${p.id}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                {p.name}
              </button>
            </h3>
            <div className="panel-more" id={`panel-${p.id}`}>
              <p className="panel-kind">{t(p.kind)}</p>
              <p>{t(p.text)}</p>
              <Link href={`/work/${p.id}`} className="text-link">{t('See the project')}</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
