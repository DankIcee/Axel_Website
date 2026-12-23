import type { Metadata } from 'next'
import { ServiceIndex } from '@/components/service-index'
import { meta, pageLang, type LangProps } from '@/lib/page'

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return meta(lang, '/services', t('Web, ERP, CRM, app and AI development services'), t('Websites and online shops, ERP, CRM, mobile apps, AI applications, confidential applications and dedicated developers.'))
}

export default function Services() {
  return <ServiceIndex />
}
