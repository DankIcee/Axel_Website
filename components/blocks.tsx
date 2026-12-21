import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, BadgeCheck, Bug, Clock, LifeBuoy, ShieldCheck, Globe, Lock, Zap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { photo, serviceNav, cloudflareCustomers, type Platform } from '@/lib/content'
import { cn } from '@/lib/utils'

/* Dark full-bleed hero with a photo. Every page opens with one. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
  tall,
}: {
  eyebrow: string
  title: React.ReactNode
  intro: string
  image: string
  children?: React.ReactNode
  tall?: boolean
}) {
  return (
    <section className={cn('relative flex items-end overflow-hidden bg-[#0b0b0e] text-white', tall ? 'min-h-[92svh]' : 'min-h-[68svh]')}>
      <Image src={photo(image, 2000)} alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/60 to-[#0b0b0e]/20" aria-hidden />
      <div className="container-site relative w-full pb-16 pt-32 sm:pb-20">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] text-white/85 ring-1 ring-inset ring-white/15 backdrop-blur">
            {eyebrow}
          </p>
          <h1 className="text-display max-w-4xl">{title}</h1>
          <p className="text-lead mt-6 max-w-2xl text-white/75">{intro}</p>
        </Reveal>
        {children && <Reveal delay={0.1} className="mt-10">{children}</Reveal>}
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, intro, dark, center }: { eyebrow: string; title: React.ReactNode; intro?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={cn('mb-14 max-w-2xl', center && 'mx-auto text-center')}>
      <p className={cn('mb-3 text-[13px] font-semibold', dark ? 'text-[#a5b4fc]' : 'text-primary')}>{eyebrow}</p>
      <h2 className="text-headline">{title}</h2>
      {intro && <p className={cn('text-lead mt-4', dark ? 'text-white/65' : 'text-muted-foreground')}>{intro}</p>}
    </Reveal>
  )
}

export function BrandLogo({ p, dark, size = 22 }: { p: Platform; dark?: boolean; size?: number }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-[15px] font-medium', dark ? 'text-white/85' : 'text-foreground/80')}>
      {p.icon && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://cdn.simpleicons.org/${p.icon}${dark ? '/white' : ''}`} alt="" width={size} height={size} loading="lazy" />
      )}
      {p.name}
    </span>
  )
}

export function PlatformStrip({ items, label, dark }: { items: Platform[]; label: string; dark?: boolean }) {
  return (
    <div>
      <p className={cn('mb-5 text-[13px]', dark ? 'text-white/50' : 'text-muted-foreground')}>{label}</p>
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
        {items.map((p) => (
          <li key={p.name}>
            <BrandLogo p={p} dark={dark} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Large photo cards for the four service pages */
export function ServiceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {serviceNav.map((s, i) => (
        <Reveal key={s.href} delay={(i % 2) * 0.05}>
          <Link href={s.href} className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-[#0b0b0e] text-white sm:aspect-[16/11]">
            <Image src={photo(s.image, 1200)} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
              <div>
                <s.icon className="mb-3 h-6 w-6" strokeWidth={1.5} aria-hidden />
                <h3 className="text-title">{s.title}</h3>
                <p className="mt-1 text-[15px] text-white/70">{s.desc}</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25 transition-colors group-hover:bg-white group-hover:text-foreground">
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

/* Exclusive 3-month warranty */
export function WarrantyBand() {
  const points = [
    { icon: Bug, title: 'Every bug fixed, free', desc: 'Anything that doesn’t work as agreed, we fix at no cost.' },
    { icon: Clock, title: 'Fast response', desc: 'Issues are picked up quickly by the developers who built it.' },
    { icon: LifeBuoy, title: 'Launch support', desc: 'Help with small adjustments while your team settles in.' },
  ]
  return (
    <section className="container-site py-24 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#2b1f8f] via-[#4338ca] to-[#7c3aed] p-8 text-white sm:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold ring-1 ring-inset ring-white/25">
                <BadgeCheck className="h-4 w-4" aria-hidden /> Asyxa exclusive
              </p>
              <h2 className="text-headline">
                3-month warranty.
                <br />
                <span className="text-white/70">On every project.</span>
              </h2>
              <p className="text-lead mt-5 max-w-lg text-white/80">
                Most agencies stop at launch. Every website, ERP, CRM and app we deliver is covered for three full months after go-live, included in the price.
              </p>
            </div>
            <ul className="grid gap-3">
              {points.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-inset ring-white/15">
                  <p.icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden />
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-[14px] text-white/70">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* Free Cloudflare protection, with companies that rely on it */
export function CloudflareBand() {
  const points = [
    { icon: ShieldCheck, title: 'DDoS & bot protection', desc: 'Attacks are absorbed before they reach your server.' },
    { icon: Lock, title: 'SSL & firewall rules', desc: 'Encrypted traffic and a web application firewall.' },
    { icon: Zap, title: 'Global CDN', desc: 'Pages served from data centres close to your visitors.' },
    { icon: Globe, title: 'DNS & uptime', desc: 'Fast, resilient DNS that keeps you online.' },
  ]
  return (
    <section className="bg-[#0b0b0e] py-24 text-white sm:py-32">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#f6821f]/15 px-3 py-1 text-[13px] font-semibold text-[#fbad41] ring-1 ring-inset ring-[#f6821f]/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/cloudflare" alt="" width={16} height={16} /> Included free
            </p>
            <h2 className="text-headline">Every application we build sits behind Cloudflare.</h2>
            <p className="text-lead mt-5 text-white/65">
              We set up and configure Cloudflare for every website and application we deliver, free of charge. It&apos;s the same network that powers around 20% of the web and 45% of the Fortune 500.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10">
                <p.icon className="mb-6 h-6 w-6 text-[#fbad41]" strokeWidth={1.5} aria-hidden />
                <p className="font-semibold">{p.title}</p>
                <p className="mt-1 text-[14px] text-white/60">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-20 border-t border-white/10 pt-10">
          <p className="mb-8 text-center text-[13px] text-white/50">Cloudflare also protects</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {cloudflareCustomers.map(({ slug, name }) => (
              <li key={slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://cdn.simpleicons.org/${slug}/white`} alt={name} title={name} width={30} height={30} loading="lazy" className="h-[30px] w-auto opacity-70" />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-[11px] text-white/30">Cloudflare customers as listed on cloudflare.com. Logos are trademarks of their owners.</p>
        </Reveal>
      </div>
    </section>
  )
}

/* Text beside a photo */
export function PhotoSplit({ image, eyebrow, title, body, points, flip }: { image: string; eyebrow: string; title: string; body: string; points?: string[]; flip?: boolean }) {
  return (
    <section className="container-site py-24 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={cn('relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[5/4] lg:aspect-[4/5]', flip && 'lg:order-2')}>
          <Image src={photo(image, 1200)} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mb-3 text-[13px] font-semibold text-primary">{eyebrow}</p>
          <h2 className="text-headline">{title}</h2>
          <p className="text-lead mt-5 text-muted-foreground">{body}</p>
          {points && (
            <ul className="mt-8 space-y-3">
              {points.map((pt) => (
                <li key={pt} className="flex gap-3 text-[16px]">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  )
}
