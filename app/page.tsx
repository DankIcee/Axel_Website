import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ProjectBrief } from '@/components/home/project-brief'
import { BrowserShowcase } from '@/components/home/browser-showcase'
import { PageHero, SectionHeading, PlatformStrip, ServiceCards, WarrantyBand, CloudflareBand } from '@/components/blocks'
import { industries, clientCountries, photo, photos, platforms as p } from '@/lib/content'

const results = [
  { value: '10,000+', label: 'vessels tracked live', project: 'Shipcomarine' },
  { value: '$2M+', label: 'traded every day', project: 'Naas Trading' },
  { value: '50,000+', label: 'monthly users', project: 'Sierra' },
  { value: '10,000+', label: 'app downloads', project: 'Immune.ae' },
]

export default function Home() {
  return (
    <>
      <PageHero
        tall
        eyebrow="Quick turnaround · 3-month warranty"
        title={<>Software for how your business actually runs.</>}
        intro="Websites and online shops, Odoo and Zoho ERP, CRM, mobile apps and custom AI applications. Designed, built and supported by one team."
        image={photos.hero}
      >
        <ProjectBrief />
      </PageHero>

      <section className="border-b bg-white">
        <div className="container-site py-10">
          <PlatformStrip
            label="Specialists in the platforms your business runs on"
            items={[p.odoo, p.zoho, p.sap, p.erpnext, p.amocrm, p.hubspot, p.shopify, p.wordpress, p.woocommerce, p.java, p.cloudflare]}
          />
        </div>
      </section>

      <section className="container-site py-24 sm:py-32">
        <SectionHeading eyebrow="Services" title="One team for your website, systems and apps." intro="Pick what you need now. Add the rest when you’re ready; it all connects." />
        <ServiceCards />
        <Reveal className="mt-8">
          <Link href="/services" className="inline-flex items-center gap-1 text-[17px] text-primary hover:underline">
            Compare all services <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      {/* People */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <p className="mb-3 text-[13px] font-semibold text-primary">The team</p>
            <h2 className="text-headline">Real people. A direct line.</h2>
            <p className="text-lead mt-5 text-muted-foreground">
              You speak with the developers and consultants doing the work, not a chain of account managers. Our developers have delivered on Odoo, Zoho, amoCRM, Shopify, WordPress and many other platforms.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Talk to us <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Reveal className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[28px]">
              <Image src={photo(photos.womanDesk, 900)} alt="" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.05} className="relative aspect-square overflow-hidden rounded-[28px]">
              <Image src={photo(photos.sketching, 700)} alt="" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-[28px]">
              <Image src={photo(photos.hoodie, 700)} alt="" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <WarrantyBand />
      <CloudflareBand />

      {/* Work */}
      <section className="container-site py-24 sm:py-32">
        <SectionHeading eyebrow="Work" title="Products people use every day." center />
        <Reveal>
          <BrowserShowcase />
        </Reveal>
        <div className="mt-20 grid gap-8 border-t pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r, i) => (
            <Reveal key={r.project} delay={i * 0.04}>
              <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">{r.value}</p>
              <p className="mt-3 text-[15px] text-muted-foreground">{r.label}</p>
              <p className="mt-1 text-[13px] font-medium text-primary">{r.project}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Clients worldwide */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <p className="mb-3 text-[13px] font-semibold text-primary">Clients</p>
            <h2 className="text-headline">Clients in the UAE, USA, UK, India, Malaysia and beyond.</h2>
            <p className="text-lead mt-5 text-muted-foreground">
              We work across time zones with businesses of every size, including confidential applications built under NDA.
            </p>
            <Link href="/clients" className="mt-8 inline-flex items-center gap-1 text-[17px] text-primary hover:underline">
              How we work with clients <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="flex flex-wrap gap-3">
              {clientCountries.map((c) => (
                <li key={c} className="rounded-full bg-muted px-5 py-3 text-[17px] font-medium tracking-tight">{c}</li>
              ))}
              <li className="rounded-full border border-dashed px-5 py-3 text-[17px] text-muted-foreground">and more</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Industries teaser */}
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <SectionHeading eyebrow="Industries" title="We know your industry’s workflows." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.slice(0, 8).map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 4) * 0.04}>
                <Link href="/industries" className="card group flex h-full flex-col p-7 transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)]">
                  <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/[0.08] text-primary">
                    <ind.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-tight">{ind.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{ind.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
