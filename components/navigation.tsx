'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown, Home, LayoutGrid, Briefcase, Globe2, Plus } from 'lucide-react'
import { serviceNav } from '@/lib/content'
import { cn } from '@/lib/utils'

const links = [
  { href: '/clients', label: 'Clients' },
  { href: '/industries', label: 'Industries' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
]

const tabs = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/services', label: 'Services', icon: LayoutGrid },
  { href: '/contact', label: 'Start', icon: Plus, primary: true },
  { href: '/clients', label: 'Clients', icon: Globe2 },
  { href: '/work', label: 'Work', icon: Briefcase },
]

export function Navigation() {
  const pathname = usePathname()
  const servicesActive = pathname === '/services' || serviceNav.some((s) => s.href === pathname)

  return (
    <>
      {/* Floating glass capsule over the page */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
        <nav className="material-dark pointer-events-auto flex h-14 w-full max-w-[860px] items-center gap-1 rounded-full py-2 pl-2 pr-2 text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
          <Link href="/" aria-label="Asyxa home" className="flex h-10 items-center gap-2 rounded-full pl-3 pr-2">
            {/* brightened so the indigo mark reads on the dark glass */}
            <Image src="/Asyxa.png" alt="" width={24} height={25} priority className="brightness-[1.6] saturate-[1.2]" />
            <span className="text-[16px] font-semibold tracking-tight">Asyxa</span>
          </Link>

          <ul className="mx-auto hidden items-center md:flex">
            <li className="group relative">
              <Link
                href="/services"
                className={cn('flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] text-white/75 transition-colors hover:text-white', servicesActive && 'text-white')}
                aria-haspopup="true"
              >
                Services <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
              </Link>
              {/* Menu grows from its trigger; opens on hover or keyboard focus */}
              <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 origin-top scale-95 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-200 group-focus-within:visible group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:visible group-hover:scale-100 group-hover:opacity-100">
                <div className="material-dark grid grid-cols-2 gap-1 rounded-3xl p-2 ring-1 ring-white/10">
                  {serviceNav.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      // drop focus so the focus-within menu closes after navigating
                      onClick={(e) => e.currentTarget.blur()}
                      className="flex gap-3 rounded-2xl p-3 transition-colors hover:bg-white/10"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                        <s.icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-[14px] font-medium">{s.title}</span>
                        <span className="block text-[12px] leading-snug text-white/55">{s.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn('rounded-full px-3.5 py-2 text-[14px] text-white/75 transition-colors hover:text-white', pathname === l.href && 'text-white')}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="btn-primary ml-auto h-10 px-4 py-0 text-[14px] md:ml-0">
            Start a project
          </Link>
        </nav>
      </header>

      {/* iOS-style tab bar on phones */}
      <nav aria-label="Primary" className="material fixed inset-x-0 bottom-0 z-50 border-t border-black/[0.06] pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-5">
          {tabs.map((t) => {
            const active = !t.primary && (pathname === t.href || (t.href === '/services' && servicesActive))
            return (
              <li key={t.label}>
                <Link
                  href={t.href}
                  className={cn(
                    'flex h-[4.5rem] flex-col items-center justify-center gap-1 text-[10px] font-medium transition-transform duration-100 active:scale-95',
                    active ? 'text-primary' : 'text-foreground/55'
                  )}
                >
                  {t.primary ? (
                    <span className="-mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30">
                      <t.icon className="h-5 w-5" strokeWidth={2.25} />
                    </span>
                  ) : (
                    <t.icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
                  )}
                  {t.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
