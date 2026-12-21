import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PageHero, SectionHeading, PlatformStrip, PhotoSplit, WarrantyBand, CloudflareBand } from '@/components/blocks'
import type { Platform } from '@/lib/content'

export type ServiceConfig = {
  eyebrow: string
  title: React.ReactNode
  intro: string
  heroImage: string
  service: string // contact form value
  platforms: Platform[]
  offeringsTitle: string
  offerings: { title: string; desc: string; tag?: string }[]
  split: { image: string; eyebrow: string; title: string; body: string; points: string[] }
  steps: { title: string; desc: string }[]
  faq: { q: string; a: string }[]
}

export function ServicePage({ c }: { c: ServiceConfig }) {
  const contactHref = `/contact?service=${encodeURIComponent(c.service)}`
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={c.heroImage}>
        <div className="flex flex-wrap gap-3">
          <Link href={contactHref} className="btn-light">
            Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <span className="btn-ghost-dark pointer-events-none">Quick turnaround · 3-month warranty</span>
        </div>
      </PageHero>

      <section className="border-b bg-white">
        <div className="container-site py-10">
          <PlatformStrip items={c.platforms} label="Our specialists work hands-on every day with" />
        </div>
      </section>

      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="What we do" title={c.offeringsTitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.offerings.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.04} className="card flex flex-col p-8">
              {o.tag && <p className="mb-4 w-fit rounded-full bg-primary/[0.08] px-2.5 py-0.5 text-[12px] font-semibold text-primary">{o.tag}</p>}
              <h3 className="text-[19px] font-semibold tracking-tight">{o.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{o.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <PhotoSplit {...c.split} />
      </div>

      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="How it works" title="A clear plan from day one." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((s, i) => (
            <li key={s.title} className="card p-8">
              <p className="mb-8 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-[13px] font-semibold text-white">{i + 1}</p>
              <h3 className="text-[19px] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="bg-white">
        <WarrantyBand />
      </div>
      <CloudflareBand />

      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="Questions" title="Good to know." />
        <div className="divide-y rounded-[28px] bg-white px-6 sm:px-10">
          {c.faq.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
