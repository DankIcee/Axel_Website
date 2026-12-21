import type { Metadata } from 'next'
import { PageHero, ServiceCards, WarrantyBand, CloudflareBand } from '@/components/blocks'
import { photos } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services | Asyxa',
  description: 'Websites and e-commerce, ERP implementation, CRM solutions, apps, AI and automation.',
}

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your business runs on."
        intro="Four practices, one team. Each project comes with a quick turnaround, free Cloudflare protection and our exclusive 3-month warranty."
        image={photos.meeting}
      />
      <section className="container-site py-24 sm:py-28">
        <ServiceCards />
      </section>
      <div className="bg-white">
        <WarrantyBand />
      </div>
      <CloudflareBand />
    </>
  )
}
