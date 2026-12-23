import type { Metadata } from 'next'
import { Clocks } from '@/components/clocks'
import { Journey } from '@/components/journey'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { meta, pageLang, type LangProps } from '@/lib/page'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/about', t('How we work with clients'), t('Asyxa spends $0 on advertising. The effort goes into quality, quick turnaround and keeping clients happy.'))
}

const BELIEFS = [
  { name: 'We price on quality', text: 'You pay for the work it takes to do it properly.' },
  { name: 'Small things stay small', text: 'A small change is a small change. We do not make a big deal of it.' },
  { name: 'Quick is a habit', text: 'Fast turnaround is how we work every day.' },
  { name: 'Happy clients come first', text: 'A client who stays is worth more to us than any campaign.' },
]

export default async function About({ params }: LangProps) {
  const { t } = await pageLang(params)
  return (
    <>
      <section className="spend wrap">
        <h1 aria-label={t('We spend $0 on advertising')}>
          <span className="spend-a" aria-hidden="true">{t('We spend')}</span>
          <span className="spend-n" dir="ltr" aria-hidden="true">
            <span>$</span>
            <RibbonSlot shape="zero" ground="#d2e7e3" priority={1} className="spend-slot" />
          </span>
          <span className="spend-b" aria-hidden="true">{t('on advertising')}</span>
        </h1>
        <p className="lead">{t('There are no adverts to pay for. The effort goes into one thing: keeping our clients happy.')}</p>
      </section>
      <div className="sheet">
        <section className="wrap band beliefs">
          <h2 className="sr">{t('What we care about instead')}</h2>
          <ul>
            {BELIEFS.map((b) => (
              <li key={b.name}>
                <h3 className="h1">{t(b.name)}</h3>
                <p>{t(b.text)}</p>
              </li>
            ))}
          </ul>
        </section>
        <Journey />
        <section className="wrap band clocks-band">
          <h2 className="h2">{t('Where our clients are, and what time it is there')}</h2>
          <Clocks />
        </section>
      </div>
      <section className="closing wrap">
        <RibbonSlot shape="contact" ground="#dcd8f6" still className="closing-slot" />
        <div className="closing-copy">
          <h2 className="h1">{t('Step one is a message')}</h2>
          <div className="actions">
            <Link href="/contact" className="button">{t('Start a project')}</Link>
            <Link href="/book" className="button button-quiet">{t('Book a call')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
