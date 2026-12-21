import type { Metadata } from 'next'
import { Reveal } from '@/components/reveal'
import { PageHero } from '@/components/blocks'
import { projects, photos } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Work | Asyxa',
  description: 'Selected platforms, apps and websites designed and built by Asyxa.',
}

export default function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Selected work."
        intro="Platforms, apps and sites running in production for teams in maritime, trading, health and more."
        image={photos.sketching}
      />

      <section className="px-6 py-24 sm:py-28">
        <div className="mx-auto grid max-w-site gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const [a, b] = p.tint
            return (
              <Reveal key={p.slug} delay={(i % 2) * 0.05}>
                <article className="card flex h-full flex-col overflow-hidden">
                  <div className="p-8 pb-6 sm:p-10 sm:pb-6">
                    <p className="text-[13px] font-semibold" style={{ color: a }}>{p.category}</p>
                    <h2 className="text-headline mt-1 !text-[clamp(1.75rem,3vw,2.5rem)]">{p.title}</h2>
                    <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{p.desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <li key={t} className="rounded-full bg-muted px-3 py-1 text-[13px] text-foreground/70">{t}</li>
                      ))}
                    </ul>
                  </div>
                  {/* shortcut: gradient artwork instead of screenshots; replace with <Image> when available */}
                  <div
                    className="mx-8 mt-auto aspect-[16/9] rounded-t-2xl sm:mx-10"
                    style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
                    aria-hidden
                  >
                    <div className="flex h-full items-end p-6">
                      <span className="text-[56px] font-bold leading-none tracking-[-0.04em] text-white/90">0{i + 1}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

    </>
  )
}
