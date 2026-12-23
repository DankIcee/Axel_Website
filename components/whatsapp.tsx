'use client'

import { whatsApp } from '@/lib/site'
import { useLang } from './lang'
import { Brand } from './tech-list'

/** Stays in the corner of every page. */
export function WhatsAppButton() {
  const { t } = useLang()
  return (
    <a className="whatsapp" href={whatsApp(t('Hello Khasim, I would like to talk to you regarding a project I had below.'))} target="_blank" rel="noreferrer" aria-label={t('Chat with us on WhatsApp')}>
      <Brand icon="whatsapp" />
    </a>
  )
}
