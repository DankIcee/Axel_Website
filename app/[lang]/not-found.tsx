'use client'

import { Link, useLang } from '@/components/lang'
import { RibbonSlot } from '@/components/ribbon'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="intro wrap">
      <div className="intro-copy">
        <h1 className="h1">{t('This page took a wrong turn')}</h1>
        <p className="lead">{t('The address does not lead anywhere. It may have moved when we rebuilt the site.')}</p>
        <div className="actions">
          <Link href="/" className="button">{t('Go to the home page')}</Link>
          <Link href="/services" className="button button-quiet">{t('See our services')}</Link>
        </div>
      </div>
      <RibbonSlot shape="lost" ground="#f2e5c6" priority={1} className="intro-slot" />
    </section>
  )
}
