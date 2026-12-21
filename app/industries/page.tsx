import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/blocks'
import { Reveal } from '@/components/reveal'
import { industries, photos } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Industries | Asyxa',
  description: 'Websites, ERP, CRM and apps for trading, retail, hospitality, logistics, real estate, health, manufacturing and startups.',
}

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built around how your industry works."
        intro="Every sector has its own workflows, rules and reports. We start from what already works in your industry and shape it to your business."
        image={photos.whiteboard}
      />
      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="Who we work with" title="Eight industries. One approach." />
        <div className="grid gap-4 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 2) * 0.05}>
              <article className="card flex h-full flex-col p-8">
                <div className="flex flex-1 flex-col">
                  <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/[0.08] text-primary">
                    <ind.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h2 className="text-[21px] font-semibold tracking-tight">{ind.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{ind.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {ind.builds.map((b) => (
                      <li key={b} className="rounded-full bg-muted px-3 py-1 text-[13px] text-foreground/75">{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
