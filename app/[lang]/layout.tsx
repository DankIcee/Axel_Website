import type { Metadata, Viewport } from 'next'
import { Google_Sans_Flex, Readex_Pro } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { JsonLd } from '@/components/json-ld'
import { LangProvider } from '@/components/lang'
import { Nav } from '@/components/nav'
import { PageMotion } from '@/components/page-motion'
import { RibbonProvider } from '@/components/ribbon'
import { WhatsAppButton } from '@/components/whatsapp'
import { LANGS, isLang, localPath, type Lang, type Translate } from '@/lib/i18n'
import { DICTIONARIES, pageLang, type LangProps } from '@/lib/page'
import { SERVICES, SITE } from '@/lib/site'
import '../globals.css'

const sans = Google_Sans_Flex({ subsets: ['latin'], axes: ['ROND', 'wdth'], variable: '--font-sans', display: 'swap' })
// Only downloaded by pages that use it.
const arabic = Readex_Pro({ subsets: ['arabic'], variable: '--font-arabic', display: 'swap', preload: false })

export const generateStaticParams = () => Object.keys(LANGS).map((lang) => ({ lang }))

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang, t } = await pageLang(params)
  return {
  metadataBase: new URL(SITE.url),
  title: { default: t('Asyxa | Websites, ERP, CRM and app development'), template: '%s | Asyxa' },
  description: t(SITE.description),
  applicationName: 'Asyxa',
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: { type: 'website', siteName: 'Asyxa', locale: LANGS[lang].og },
  twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = { colorScheme: 'light' }

const company = (lang: Lang, t: Translate) => ({
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#company`,
      name: 'Asyxa',
      url: SITE.url,
      logo: `${SITE.url}/Asyxa.png`,
      email: SITE.email,
      description: t(SITE.description),
      areaServed: ['AE', 'US', 'GB', 'IN', 'MY'].map((name) => ({ '@type': 'Country', name })),
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: `+${SITE.whatsapp}`, url: SITE.url + localPath(lang, '/contact'), availableLanguage: Object.keys(LANGS) },
      knowsAbout: SERVICES.map((s) => t(s.name)),
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, name: 'Asyxa', url: SITE.url, inLanguage: Object.keys(LANGS), publisher: { '@id': `${SITE.url}/#company` } },
  ],
})

export default async function RootLayout({ children, params }: LangProps & { children: ReactNode }) {
  if (!isLang((await params).lang)) notFound()
  const { lang, t } = await pageLang(params)
  return (
    <html lang={lang} dir={LANGS[lang].dir} className={`${sans.variable} ${arabic.variable}`} data-tone="light">
      <body>
        <JsonLd data={company(lang, t)} />
        <a className="skip" href="#main">
          {t('Skip to content')}
        </a>
        <LangProvider lang={lang} dictionary={DICTIONARIES[lang]}>
        <RibbonProvider>
          <Nav />
          <main id="main" tabIndex={-1}>
            <PageMotion>{children}</PageMotion>
          </main>
          <Footer t={t} />
          <WhatsAppButton />
        </RibbonProvider>
        </LangProvider>
      </body>
    </html>
  )
}
