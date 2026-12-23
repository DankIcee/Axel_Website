import type { Metadata } from 'next'
import { FaqList } from '@/components/faq-list'
import { JsonLd } from '@/components/json-ld'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { FAQ, FAQ_GROUPS } from '@/lib/faq'
import { meta, pageLang, type LangProps } from '@/lib/page'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/faq', t('Questions about price, timing and warranty'), t('How long projects take, how Asyxa prices them, and what happens after launch.'))
}

export default async function Faq({ params }: LangProps) {
  const { lang, t } = await pageLang(params)
  return (
    <>
      <JsonLd
        data={{
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })),
        }}
      />
      <section className="intro wrap">
        <div className="intro-copy">
          <h1 className="h1">{t('Questions people ask us first')}</h1>
          <p className="lead">{t('Time, price, and what happens afterwards. If yours is missing,')} <Link href="/contact">{t('send it to us')}</Link>.</p>
        </div>
        <RibbonSlot shape="question" ground="#f1dbe4" priority={1} className="intro-slot" />
      </section>
      <div className="sheet">
        <div className="wrap band faq-groups">
          {FAQ_GROUPS.map((g) => (
            <section key={g.name}>
              <h2 className="h2">{t(g.name)}</h2>
              <FaqList items={g.items} t={t} />
            </section>
          ))}
        </div>
      </div>
      <section className="closing wrap">
        <RibbonSlot shape="contact" ground="#dcd8f6" still className="closing-slot" />
        <div className="closing-copy">
          <h2 className="h1">{t('Still wondering about something?')}</h2>
          <div className="actions"><Link href="/contact" className="button">{t('Ask us')}</Link><Link href="/book" className="button button-quiet">{t('Book a call')}</Link></div>
        </div>
      </section>
    </>
  )
}
