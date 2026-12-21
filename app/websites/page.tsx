import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { websites } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Websites & E-commerce | Asyxa',
  description: 'Websites, online shops and custom web platforms on WordPress, Shopify, WooCommerce and Java.',
}

export default function Page() {
  return <ServicePage c={websites} />
}
