import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { apps } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Apps, AI & Automation | Asyxa',
  description: 'Mobile apps, AI assistants and workflow automation.',
}

export default function Page() {
  return <ServicePage c={apps} />
}
