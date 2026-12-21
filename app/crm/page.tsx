import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { crm } from '@/lib/services'

export const metadata: Metadata = {
  title: 'CRM Solutions | Asyxa',
  description: 'Zoho CRM, amoCRM, Odoo CRM and HubSpot setup, custom modules, migration and integrations.',
}

export default function Page() {
  return <ServicePage c={crm} />
}
