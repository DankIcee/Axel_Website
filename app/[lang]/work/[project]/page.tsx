import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ViewTransition, type CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/json-ld'
import { Link } from '@/components/lang'
import { Frame, ProjectArt } from '@/components/project-art'
import { TechList } from '@/components/tech-list'
import { meta, pageLang } from '@/lib/page'
import { PROJECTS, service } from '@/lib/site'
import { pick } from '@/lib/tech'

type Props = { params: Promise<{ lang: string; project: string }> }

export const generateStaticParams = () => PROJECTS.map((p) => ({ project: p.id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params
  const { lang, t } = await pageLang(params)
  const p = PROJECTS.find((x) => x.id === project)
  return p ? meta(lang, `/work/${p.id}`, `${p.name}: ${t(p.kind).toLowerCase()}`, t(p.text)) : {}
}

export default async function ProjectPage({ params }: Props) {
  const { project } = await params
  const { lang, t } = await pageLang(params)
  const index = PROJECTS.findIndex((x) => x.id === project)
  if (index < 0) notFound()
  const p = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const s = service(p.service)

  const [main, ...more] = p.shots ?? []

  return (
    <div className="project">
      <header className="project-top" style={{ background: p.ground }}>
        <div className="wrap project-intro">
          <Breadcrumbs lang={lang} trail={[[t('Work'), '/work'], [p.name, `/work/${p.id}`]]} />
          <div>
            <h1 className="hero-title">{p.name}</h1>
            {p.headline && <p className="h2">{t(p.headline)}</p>}
          </div>
          <div className="project-about">
            <TechList items={pick(...p.tech).map(([name, icon]) => [t(name), icon])} />
            <p className="lead">{t(p.text)}</p>
            {p.link && (
              <div className="actions">
                <a href={p.link} target="_blank" rel="noreferrer" className="button">{t('Visit the site')}</a>
              </div>
            )}
          </div>
        </div>
        {main ? (
          <div className="wrap project-shot">
            <ViewTransition name={`shot-${p.id}`} share="morph" default="none"><Frame shot={main} t={t} lazy={false} /></ViewTransition>
          </div>
        ) : (
          <div className="project-art"><ProjectArt p={p} /></div>
        )}
      </header>
      <div className="wrap band project-body">
        <dl className="project-facts">
          {p.client && <div><dt>{t('Client')}</dt><dd>{p.client}</dd></div>}
          <div><dt>{t('Type')}</dt><dd>{t(p.kind)}</dd></div>
          <div><dt>{t('Status')}</dt><dd><span className="status" data-status={p.status}>{t(p.status)}</span></dd></div>
          <div><dt>{t('Service')}</dt><dd><Link href={`/${s.slug}`} className="text-link">{t(s.name)}</Link></dd></div>
        </dl>
        <div className="project-points">
          {p.points.map((x) => (
            <section key={x.name}>
              <h2 className="h2">{t(x.name)}</h2>
              <p className="lead">{t(x.text)}</p>
            </section>
          ))}
        </div>
      </div>
      {p.results && (
        <section className="results" style={{ background: p.ground }}>
          <div className="wrap band">
            <h2 className="h1">{t(p.results.title)}</h2>
            {p.results.rows.map((r) => (
              <div key={r.name} className="result">
                <h3>{t(r.name)}</h3>
                <dl>
                  {r.bars.map((b, i) => (
                    <div key={b.name} data-new={i > 0}>
                      <dt>{t(b.name)}</dt>
                      <dd><i style={{ '--size': b.size } as CSSProperties} aria-hidden="true" /><strong>{t(b.value)}</strong></dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {p.results.note && <p className="demo-note">{t(p.results.note)}</p>}
          </div>
        </section>
      )}
      {more.length > 0 && (
        <div className="wrap band gallery">
          {more.map((x) => (
            <figure key={x.src} data-phone={x.phone}>
              <Frame shot={x} />
              <figcaption>{t(x.text)}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <Link href={`/work/${next.id}`} className="project-next" style={{ background: next.ground }}>
        <ProjectArt p={next} morph />
        <span className="wrap"><span><small>{t('Next project')}</small><strong className="h1">{next.name}</strong></span></span>
      </Link>
    </div>
  )
}
