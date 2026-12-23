import type { Metadata } from 'next'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { WorkList } from '@/components/work-list'
import { meta, pageLang, type LangProps } from '@/lib/page'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/work', t('Our work: websites, platforms and apps'), t('Projects by Asyxa: Shipcomarine, Naas Trading, Sierra and Immune.ae.'))
}

export default async function Work({ params }: LangProps) {
  const { t } = await pageLang(params)
  return (
    <>
      <section className="intro wrap">
        <div className="intro-copy">
          <h1 className="h1">{t('Work we can show you')}</h1>
          <p className="lead">{t('Shipping, trading, recruitment and health: four finished projects from very different businesses, and a look at what is still being built.')}</p>
        </div>
        <RibbonSlot shape="work" ground="#d3e2f4" priority={1} className="intro-slot" />
      </section>
      <div className="sheet">
        <div className="wrap band">
          <WorkList />
        </div>
      </div>
      <section className="closing wrap">
        <RibbonSlot shape="confidential" ground="#171b47" dark still className="closing-slot" />
        <div className="closing-copy">
          <h2 className="h1">{t('Some work we cannot show you')}</h2>
          <p className="lead">{t('Some clients ask us to keep their project to ourselves, so it will never appear on this page.')}</p>
          <div className="actions">
            <Link href="/confidential" className="button">{t('About confidential projects')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
