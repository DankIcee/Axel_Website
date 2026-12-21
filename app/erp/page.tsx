import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { erp } from '@/lib/services'

export const metadata: Metadata = {
  title: 'ERP Implementation | Asyxa',
  description: 'Odoo and Zoho ERP implementation, custom modules, data migration and training.',
}

export default function Page() {
  return <ServicePage c={erp} />
}
