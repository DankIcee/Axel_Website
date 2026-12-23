import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContactForm } from '@/components/contact-form'
import { Link } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'
import { Brand } from '@/components/tech-list'
import { meta, pageLang, type LangProps } from '@/lib/page'
import { SITE, whatsApp } from '@/lib/site'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/contact', t('Contact us to start a project'), t('Tell Asyxa what you need: a website, an online shop, an ERP or CRM system, a mobile app, an AI application or a dedicated developer.'))
}

export default async function Contact({ params }: LangProps) {
  const { t } = await pageLang(params)
  return (
    <section className="contact wrap">
      <div className="contact-side">
        <h1 className="h1">{t('Tell us what you need')}</h1>
        <p className="lead">
          {t('Use the form, or write to')} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
        <div className="actions">
          <a href={whatsApp(t('Hello Khasim, I would like to talk to you regarding a project I had below.'))} target="_blank" rel="noreferrer" className="button button-whatsapp">
            <Brand icon="whatsapp" /> WhatsApp
          </a>
          <Link href="/book" className="button button-quiet">{t('Book a call')}</Link>
        </div>
        <ol className="contact-steps" aria-label={t('What happens next')}>
          <li>{t('We read it and reply to your email.')}</li>
          <li>{t('We talk it through, by call or by message.')}</li>
          <li>{t('You get a plan, a price and a date.')}</li>
        </ol>
        <RibbonSlot shape="contact" ground="#dcd8f6" priority={1} className="contact-slot" />
      </div>
      <Suspense>
        <ContactForm />
      </Suspense>
    </section>
  )
}
