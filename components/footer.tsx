import Link from 'next/link'
import { ArrowRight, ShieldCheck, BadgeCheck } from 'lucide-react'
import { serviceNav } from '@/lib/content'

const cols = [
  { title: 'Services', links: [...serviceNav.map((s) => ({ href: s.href, label: s.title })), { href: '/services', label: 'All services' }] },
  {
    title: 'Platforms',
    links: [
      { href: '/erp', label: 'Odoo' },
      { href: '/erp', label: 'Zoho One & 40+ Zoho apps' },
      { href: '/erp', label: 'SAP B1, Dynamics 365, NetSuite' },
      { href: '/crm', label: 'amoCRM' },
      { href: '/websites', label: 'Shopify' },
      { href: '/websites', label: 'WordPress & WooCommerce' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/clients', label: 'Clients' },
      { href: '/work', label: 'Work' },
      { href: '/industries', label: 'Industries' },
      { href: '/contact', label: 'Contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0e] text-white">
      <div className="container-site pt-20">
        {/* CTA row */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-headline max-w-xl">Have a project in mind?</h2>
            <p className="text-lead mt-3 max-w-lg text-white/60">Quick turnaround, a 3-month warranty and a team that answers.</p>
          </div>
          <Link href="/contact" className="btn-light shrink-0">
            Start a project <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="max-w-xs text-[15px] leading-relaxed text-white/60">
              Asyxa builds websites, ERP and CRM systems, apps and automation for growing businesses.
            </p>
            <a href="mailto:contact@asyxa.com" className="mt-5 inline-block text-[17px] font-medium hover:underline">
              contact@asyxa.com
            </a>
            <ul className="mt-8 space-y-3 text-[13px] text-white/75">
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-[#a5b4fc]" aria-hidden /> 3-month warranty on every project
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#f6821f]" aria-hidden /> Cloudflare protection included, free
              </li>
            </ul>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="mb-4 text-[13px] font-semibold text-white/40">{c.title}</h3>
              <ul className="space-y-3 text-[14px]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[12px] text-white/40 md:flex-row md:justify-between">
          <p>Copyright © {new Date().getFullYear()} Asyxa. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a href="https://www.linkedin.com/in/khasimakram/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Khasim.A
            </a>
            . Photos from Unsplash.
          </p>
        </div>
      </div>
      {/* Oversized wordmark, cropped by the footer edge */}
      <p aria-hidden className="pointer-events-none select-none text-center text-[22vw] font-bold leading-[0.75] tracking-[-0.06em] text-white/[0.04]">
        Asyxa
      </p>
    </footer>
  )
}
