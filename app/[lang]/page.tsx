import type { Metadata } from 'next'
import { CloudflareGate, CloudflareUsers } from '@/components/cloudflare-gate'
import { FaqList } from '@/components/faq-list'
import { Hero } from '@/components/hero'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { ServiceStage } from '@/components/service-stage'
import { TechWall } from '@/components/tech-wall'
import { Warranty } from '@/components/warranty'
import { WorkPanels } from '@/components/work-panels'
import { FAQ } from '@/lib/faq'
import { meta, pageLang, type LangProps } from '@/lib/page'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta((await pageLang(params)).lang, '/')
}

export default async function Home({ params }: LangProps) {
  const { t } = await pageLang(params)
  return (
    <>
      <Hero />

      <ServiceStage />

      <div className="sheet">
        <div id="warranty"><Warranty /></div>
        <section id="cloudflare" className="wrap band gate-band">
          <div className="gate-copy">
            <h2 className="h2">{t('Free Cloudflare on every application')}</h2>
            <p className="lead">
              {t('Everything we launch sits behind Cloudflare, the network that powers about 20% of the Internet. It filters hostile traffic before that traffic reaches you, and we include it at no extra cost.')}
            </p>
          </div>
          <CloudflareGate t={t} />
          <CloudflareUsers t={t} />
        </section>
        <section className="wrap band work-band">
          <div className="band-head">
            <h2 className="h2">{t('Some of what we have built')}</h2>
            <Link href="/work" className="text-link">{t('See all work')}</Link>
          </div>
          <WorkPanels />
        </section>
        <section id="technology" className="wrap band wall-band">
          <h2 className="h2">{t('Tell us what you use. We probably know it.')}</h2>
          <TechWall />
        </section>
        <section className="wrap band details faq-band">
          <div>
            <h2 className="h2">{t('Asked before every project')}</h2>
            <p><Link href="/faq" className="text-link">{t('All questions and answers')}</Link></p>
          </div>
          <FaqList items={FAQ.filter((f) => f.home)} t={t} />
        </section>
      </div>

      <section className="closing wrap">
        <RibbonSlot shape="contact" ground="#dcd8f6" still className="closing-slot" />
        <div className="closing-copy">
          <h2 className="h1">{t('Tell us what you need built')}</h2>
          <p className="lead">{t('A few lines are enough to start. Quick turnaround is part of how we work.')}</p>
          <div className="actions">
            <Link href="/contact" className="button">{t('Start a project')}</Link>
            <Link href="/book" className="button button-quiet">{t('Book a call')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
