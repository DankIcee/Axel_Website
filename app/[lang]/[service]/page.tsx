import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ComponentType, CSSProperties } from 'react'
import { OrderDemo } from '@/components/demos/order'
import { PhoneDemo } from '@/components/demos/phone'
import { PipelineDemo } from '@/components/demos/pipeline'
import { ReaderDemo } from '@/components/demos/reader'
import { RedactedDemo } from '@/components/demos/redacted'
import { ShopDemo } from '@/components/demos/shop'
import { TeamDemo } from '@/components/demos/team'
import { Breadcrumbs, JsonLd } from '@/components/json-ld'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { TechList } from '@/components/tech-list'
import { WorkPanels } from '@/components/work-panels'
import { localPath } from '@/lib/i18n'
import { meta, pageLang } from '@/lib/page'
import { pick, techGroups } from '@/lib/tech'
import { PROJECTS, SERVICES, SITE, type Service } from '@/lib/site'

const DEMOS: Record<Service['slug'], ComponentType> = {
  websites: ShopDemo,
  erp: OrderDemo,
  crm: PipelineDemo,
  mobile: PhoneDemo,
  ai: ReaderDemo,
  confidential: RedactedDemo,
  developers: TeamDemo,
}

type Props = { params: Promise<{ lang: string; service: string }> }

export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params
  const { lang, t } = await pageLang(params)
  const s = SERVICES.find((x) => x.slug === service)
  return s ? meta(lang, `/${s.slug}`, t(s.search), t(s.short)) : {}
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params
  const { lang, t } = await pageLang(params)
  const index = SERVICES.findIndex((x) => x.slug === service)
  if (index < 0) notFound()
  const s = SERVICES[index]
  const next = SERVICES[(index + 1) % SERVICES.length]
  const Demo = DEMOS[s.slug]

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Service',
          name: t(s.name),
          serviceType: t(s.search),
          description: t(s.lead),
          url: SITE.url + localPath(lang, `/${s.slug}`),
          provider: { '@id': `${SITE.url}/#company` },
        }}
      />
      <section className="intro wrap">
        <div className="intro-copy">
          <Breadcrumbs lang={lang} trail={[[t('Services'), '/services'], [t(s.name), `/${s.slug}`]]} />
          <h1 className="h1">{t(s.title)}</h1>
          <p className="lead">{t(s.lead)}</p>
          {s.chips.length > 0 && <TechList items={pick(...s.chips)} />}
          <div className="actions">
            <Link href={`/contact?service=${s.slug}`} className="button">{t('Start a project')}</Link>
            <Link href="/book" className="button button-quiet">{t('Book a call')}</Link>
          </div>
        </div>
        <RibbonSlot shape={s.shape} face={s.face} ground={s.ground} dark={s.dark} priority={1} className="intro-slot" />
      </section>

      <div className="sheet">
        <section className="wrap band">
          <div className="demo-head">
            <h2 className="h2">{t(s.demo.title)}</h2>
            <p>{t(s.demo.text)}</p>
          </div>
          <Demo />
        </section>

        <section className="wrap band ways">
          <h2 className="h2">{t(s.detailTitle)}</h2>
          <dl style={{ '--card': s.dark ? '#e4e3f4' : s.ground } as CSSProperties}>
            {s.details.map((d) => (
              <div key={d.name}>
                <dt>{t(d.name)}</dt>
                <dd>{t(d.text)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {PROJECTS.some((p) => p.service === s.slug) && (
          <section className="wrap band work-band">
            <div className="band-head">
              <h2 className="h2">{t('Some of what we have built')}</h2>
              <Link href="/work" className="text-link">{t('See all work')}</Link>
            </div>
            <WorkPanels service={s.slug} />
          </section>
        )}

        {s.tech.length > 0 && (
          <section className="wrap band details tools">
            <h2 className="h2">{t('What we work with')}</h2>
            <div>
              {techGroups(...s.tech).map((g) => (
                <div key={g.id}>
                  {s.tech.length > 1 && <h3>{t(g.name)}</h3>}
                  <TechList items={g.items} />
                </div>
              ))}
              <p className="demo-note">{t('Using something that is not here? Ask us. We have probably met it.')}</p>
            </div>
          </section>
        )}

        {s.slug !== 'developers' && (
          <section className="wrap band included">
            <p>
              {t('Comes with')} <Link href="/#warranty">{t('three months of warranty')}</Link> {t('and')} <Link href="/#cloudflare">{t('free Cloudflare')}</Link>.
            </p>
          </section>
        )}
      </div>

      <Link href={`/${next.slug}`} className="next wrap">
        <div>
          <span>{t('Next service')}</span>
          <h2 className="h1">{t(next.name)}</h2>
        </div>
        <RibbonSlot shape={next.shape} face={next.face} ground={next.ground} dark={next.dark} still className="next-slot" />
      </Link>
    </>
  )
}
