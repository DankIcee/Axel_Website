import type { Metadata } from 'next'
import { meta, pageLang, type LangProps } from '@/lib/page'
import { SITE, whatsApp } from '@/lib/site'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/book', t('Book a call'), t('Pick a time for a 30-minute call with Asyxa about your website, ERP, CRM, app or AI project.'))
}

/** Calendly in a plain frame, so its scripts load here and nowhere else. */
export default async function Book({ params }: LangProps) {
  const { t } = await pageLang(params)
  return (
    <section className="book wrap">
      <div className="book-copy">
        <h1 className="h1">{t('Pick a time to talk')}</h1>
        <p className="lead">{t('Thirty minutes about your project. The times shown are in your own time zone.')}</p>
        <p className="book-other">
          <a href={SITE.calendly} target="_blank" rel="noreferrer" className="text-link">{t('Open the calendar in a new tab')}</a>
          <a href={whatsApp(t('Hello Khasim, I would like to talk to you regarding a project I had below.'))} target="_blank" rel="noreferrer" className="text-link">{t('Message us on WhatsApp instead')}</a>
        </p>
      </div>
      <iframe src={`${SITE.calendly}?embed_type=Inline&embed_domain=www.asyxa.com&hide_event_type_details=1&primary_color=2a3a9f&text_color=12153a`} title={t('Booking calendar')} className="book-frame" dir="ltr" />
    </section>
  )
}
