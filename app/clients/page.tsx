import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe2, FileLock2, Users, PackageCheck, KeyRound, ServerCog, EyeOff, ScrollText } from 'lucide-react'
import { PageHero, SectionHeading, WarrantyBand } from '@/components/blocks'
import { Reveal } from '@/components/reveal'
import { clientCountries, photos, projects } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Clients | Asyxa',
  description: 'Clients in the UAE, USA, UK, India, Malaysia and more. Fixed-scope projects, dedicated developers and confidential applications built under NDA.',
}

const models = [
  {
    icon: PackageCheck,
    title: 'Fixed-scope projects',
    desc: 'A clear scope, timeline and quote up front. Ideal for websites, ERP and CRM implementations and new apps.',
    points: ['Fixed price', 'Weekly progress demos', '3-month warranty'],
  },
  {
    icon: Users,
    title: 'Dedicated developers',
    desc: 'Recruitment-based custom development: hire our developers on a monthly basis to work inside your team, on your stack and your process.',
    points: ['Monthly engagement', 'Developers matched to your stack', 'Scale the team up or down'],
  },
  {
    icon: FileLock2,
    title: 'Confidential applications',
    desc: 'Internal systems and products that can’t be shown publicly, built under NDA with strict access controls.',
    points: ['NDA before the first call', 'Your cloud or your servers', 'Named developers only'],
  },
]

const confidentiality = [
  { icon: ScrollText, title: 'NDA first', desc: 'We sign before you share anything sensitive.' },
  { icon: KeyRound, title: 'Least access', desc: 'Only the developers on your project get access, and it is removed at handover.' },
  { icon: ServerCog, title: 'Your infrastructure', desc: 'Code and data can stay in your own repositories, cloud or on-premise servers.' },
  { icon: EyeOff, title: 'Never in our portfolio', desc: 'Confidential work is never shown, named or used as a case study.' },
]

export default function Clients() {
  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Clients around the world."
        intro="We build for businesses in the UAE, USA, UK, India, Malaysia and more, from public platforms to confidential internal systems."
        image={photos.meeting}
      />

      {/* Where */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Where our clients are" title="One team. Many time zones." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clientCountries.map((c, i) => (
              <Reveal key={c} delay={(i % 3) * 0.04} className="flex items-center gap-4 rounded-[24px] bg-muted/60 p-6">
                <Globe2 className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden />
                <span className="text-[19px] font-semibold tracking-tight">{c}</span>
              </Reveal>
            ))}
            <Reveal delay={0.08} className="flex items-center gap-4 rounded-[24px] border border-dashed p-6 text-muted-foreground">
              <Globe2 className="h-6 w-6" strokeWidth={1.5} aria-hidden />
              <span className="text-[19px] font-semibold tracking-tight">And more</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="Ways to work with us" title="Pick the model that fits." />
        <div className="grid gap-4 lg:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.05} className="card flex flex-col p-8">
              <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/[0.08] text-primary">
                <m.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="text-title">{m.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.desc}</p>
              <ul className="mt-auto space-y-2 pt-8 text-[15px]">
                {m.points.map((pt) => (
                  <li key={pt} className="border-t pt-2">{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Confidential */}
      <section className="bg-[#0b0b0e] py-24 text-white sm:py-32">
        <div className="container-site">
          <SectionHeading
            dark
            eyebrow="Confidential applications"
            title="Some of our best work, you’ll never see."
            intro="Many of our clients run systems they can’t talk about publicly. We treat that confidentiality as part of the job."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {confidentiality.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10">
                <c.icon className="mb-6 h-6 w-6 text-[#a5b4fc]" strokeWidth={1.5} aria-hidden />
                <p className="font-semibold">{c.title}</p>
                <p className="mt-1 text-[14px] text-white/60">{c.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Public work */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading eyebrow="Work we can show" title="A few public projects." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.04}>
              <Link href="/work" className="card block h-full p-7 transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)]">
                <span className="mb-8 block h-2 w-12 rounded-full" style={{ background: `linear-gradient(90deg, ${p.tint[0]}, ${p.tint[1]})` }} aria-hidden />
                <p className="text-[13px] font-semibold" style={{ color: p.tint[0] }}>{p.category}</p>
                <h3 className="mt-1 text-[21px] font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link href="/contact" className="btn-primary">
            Become a client <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      <div className="bg-white">
        <WarrantyBand />
      </div>
    </>
  )
}
