import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/json-ld'
import { Link } from '@/components/lang'
import { ProjectArt } from '@/components/project-art'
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

  return (
    <div className="project">
      <Breadcrumbs lang={lang} trail={[[t('Work'), '/work'], [p.name, `/work/${p.id}`]]} />
      <header className="project-top" style={{ background: p.ground }}>
        <div className="wrap">
          <Link href="/work" className="text-link">{t('All work')}</Link>
          <h1 className="hero-title">{p.name}</h1>
          <p className="lead">{t(p.text)}</p>
        </div>
        <div className="project-art"><ProjectArt id={p.id} /></div>
      </header>
      <div className="wrap band project-body">
        <dl className="project-facts">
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
          <section>
            <h2 className="h2">{t('Built with')}</h2>
            <TechList items={pick(...p.tech).map(([name, icon]) => [t(name), icon])} />
          </section>
        </div>
      </div>
      <Link href={`/work/${next.id}`} className="project-next" style={{ background: next.ground }}>
        <ProjectArt id={next.id} />
        <span className="wrap"><span><small>{t('Next project')}</small><strong className="h1">{next.name}</strong></span></span>
      </Link>
    </div>
  )
}
