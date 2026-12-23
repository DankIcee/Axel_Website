import type { Translate } from '@/lib/i18n'
import { SERVICES, SITE, whatsApp } from '@/lib/site'
import { LangLinks, Link } from './lang'

export function Footer({ t }: { t: Translate }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <a className="footer-mail" dir="ltr" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        <div className="footer-grid">
          <p className="footer-about">{t('Websites, business systems and custom software. Clients in the UAE, USA, UK, India, Malaysia and beyond.')}</p>
          <nav aria-label={t('Services')}>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`}>{t(s.name)}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t('Company')}>
            <ul>
              <li><Link href="/work">{t('Work')}</Link></li>
              <li><Link href="/about">{t('How we work')}</Link></li>
              <li><Link href="/faq">{t('FAQ')}</Link></li>
              <li><Link href="/contact">{t('Start a project')}</Link></li>
              <li><Link href="/book">{t('Book a call')}</Link></li>
              <li><a href={whatsApp(t('Hello Khasim, I would like to talk to you regarding a project I had below.'))} target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
          </nav>
        </div>
        <LangLinks />
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Asyxa</span>
          <a href="https://www.linkedin.com/in/khasimakram/" target="_blank" rel="noreferrer">
            {t('Developed by {name}', { name: 'Khasim.A' })}
          </a>
        </div>
      </div>
    </footer>
  )
}
