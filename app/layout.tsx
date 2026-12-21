import type { Metadata, Viewport } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'Asyxa | Websites, ERP, CRM and apps',
  description:
    'Asyxa builds websites and online shops, implements Odoo and Zoho ERP and CRM, and develops apps and AI tools for growing businesses.',
  keywords: ['Odoo implementation', 'Zoho CRM', 'amoCRM', 'ERP', 'Shopify', 'WordPress', 'web development', 'mobile apps'],
  icons: { icon: '/favicon.png' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
