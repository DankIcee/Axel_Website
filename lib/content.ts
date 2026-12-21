import { Store, Boxes, Users, Smartphone, Ship, LineChart, HeartPulse, Utensils, Building2, Rocket, ShoppingBag, Factory } from 'lucide-react'

// One source for the copy shared across pages.

// Unsplash photo ids (free licence). shortcut: hotlinked from Unsplash; replace with real Asyxa team photos when available.
export const photos = {
  hero: '1789388227187-62020089c359',
  devGlasses: '1790597037801-547c3eb30a7e',
  womanDesk: '1789387036874-e25ddc316c61',
  thinker: '1753450711825-b58801aee254',
  officeWoman: '1743705340960-c4b255919bc2',
  whiteboard: '1758873269013-d914addd5d3b',
  sketching: '1532622785990-d2c36a76f5a6',
  warehouseTablet: '1781559818983-c32838ee3d55',
  warehouseScan: '1794941437452-4abd10d9d58a',
  stockTablet: '1648824572347-517357c9c44e',
  ledgerPhone: '1681505515542-3a6c4ef756c4',
  designerPhone: '1753164597612-5e71b83fda91',
  parcels: '1770013413878-2530e2c3d82b',
  cafe: '1753351052046-8c6818304a4f',
  hoodie: '1790269117072-2f836ba15b45',
  meeting: '1758873269035-aae0e1fd3422',
}
export const photo = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

// Brand marks from the Simple Icons CDN; null = no icon available, shown as text.
export const platforms = {
  odoo: { name: 'Odoo', icon: 'odoo' },
  zoho: { name: 'Zoho', icon: 'zoho' },
  amocrm: { name: 'amoCRM', icon: null },
  hubspot: { name: 'HubSpot', icon: 'hubspot' },
  salesforce: { name: 'Salesforce', icon: null },
  wordpress: { name: 'WordPress', icon: 'wordpress' },
  woocommerce: { name: 'WooCommerce', icon: 'woocommerce' },
  shopify: { name: 'Shopify', icon: 'shopify' },
  java: { name: 'Java', icon: 'openjdk' },
  nextjs: { name: 'Next.js', icon: 'nextdotjs' },
  react: { name: 'React Native', icon: 'react' },
  flutter: { name: 'Flutter', icon: 'flutter' },
  framer: { name: 'Framer', icon: 'framer' },
  zapier: { name: 'Zapier', icon: 'zapier' },
  make: { name: 'Make', icon: 'make' },
  n8n: { name: 'n8n', icon: 'n8n' },
  cloudflare: { name: 'Cloudflare', icon: 'cloudflare' },
  sap: { name: 'SAP Business One', icon: 'sap' },
  dynamics: { name: 'Microsoft Dynamics 365', icon: null },
  netsuite: { name: 'Oracle NetSuite', icon: null },
  erpnext: { name: 'ERPNext', icon: 'erpnext' },
  quickbooks: { name: 'QuickBooks', icon: 'quickbooks' },
  xero: { name: 'Xero', icon: 'xero' },
  sage: { name: 'Sage', icon: 'sage' },
  tally: { name: 'Tally', icon: null },
} as const
export type Platform = (typeof platforms)[keyof typeof platforms]

// Listed as Cloudflare customers on cloudflare.com (checked Dec 2026).
export const cloudflareCustomers = [
  { slug: 'shopify', name: 'Shopify' },
  { slug: 'atlassian', name: 'Atlassian' },
  { slug: 'stripe', name: 'Stripe' },
  { slug: 'uber', name: 'Uber' },
  { slug: 'hubspot', name: 'HubSpot' },
  { slug: 'garmin', name: 'Garmin' },
  { slug: 'asana', name: 'Asana' },
  { slug: 'indeed', name: 'Indeed' },
]

export const serviceNav = [
  { href: '/websites', title: 'Websites & E‑commerce', short: 'Websites', desc: 'WordPress, Shopify and custom builds.', icon: Store, image: photos.designerPhone },
  { href: '/erp', title: 'ERP Implementation', short: 'ERP', desc: 'Odoo and Zoho, set up around how you work.', icon: Boxes, image: photos.warehouseTablet },
  { href: '/crm', title: 'CRM Solutions', short: 'CRM', desc: 'Zoho, amoCRM, Odoo CRM and custom modules.', icon: Users, image: photos.ledgerPhone },
  { href: '/apps', title: 'Apps, AI & Automation', short: 'Apps & AI', desc: 'Custom AI applications, mobile apps and automation.', icon: Smartphone, image: photos.devGlasses },
]

// Values must match what the contact form sends.
export const serviceOptions = ['Website', 'E-commerce Store', 'ERP Implementation', 'CRM Setup', 'Custom Odoo / Zoho Module', 'Mobile App', 'AI App', 'Automation', 'Dedicated Developers', 'Confidential Application', 'Other']
export const budgetOptions = ['Under $1K', '$1K – $2.5K', '$2.5K – $5K', '$5K – $10K', '$10K – $20K', '$20K+']

export const quickStarts = [
  { label: 'Website or online shop', service: 'Website' },
  { label: 'Odoo / Zoho ERP', service: 'ERP Implementation' },
  { label: 'CRM setup', service: 'CRM Setup' },
  { label: 'Custom AI application', service: 'AI App' },
]

export const projects = [
  { slug: 'shipcomarine', title: 'Shipcomarine', category: 'Maritime Platform', desc: 'Real-time fleet tracking and an analytics dashboard monitoring 10,000+ vessels.', tech: ['Next.js', 'PostgreSQL', 'WebSockets'], tint: ['#1d4ed8', '#60a5fa'] },
  { slug: 'naas', title: 'Naas Trading', category: 'Trading Platform', desc: 'An enterprise trading platform with live market data and $2M+ daily volume.', tech: ['React', 'Node.js', 'Redis'], tint: ['#047857', '#34d399'] },
  { slug: 'sierra', title: 'Sierra', category: 'Digital Experience', desc: 'A customer experience used by 50,000+ people every month.', tech: ['Next.js', 'Framer Motion', 'Supabase'], tint: ['#c2410c', '#fb923c'] },
  { slug: 'immune', title: 'Immune.ae', category: 'Health & Wellness', desc: 'A mobile-first wellness platform with personalised recommendations and 10,000+ downloads.', tech: ['React Native', 'AI/ML', 'Firebase'], tint: ['#be185d', '#f472b6'] },
]

export const clientCountries = ['United Arab Emirates', 'United States', 'United Kingdom', 'India', 'Malaysia']

export const industries = [
  { title: 'Trading & Distribution', desc: 'Inventory, purchasing, multi-currency invoicing and sales pipelines in one system.', builds: ['Odoo / Zoho ERP', 'B2B portals', 'CRM'], icon: LineChart },
  { title: 'Retail & E‑commerce', desc: 'Online shops connected to stock, payments, delivery and accounting.', builds: ['Shopify', 'WooCommerce', 'POS integration'], icon: ShoppingBag },
  { title: 'Food & Hospitality', desc: 'Ordering, loyalty, recipes and food-cost control across outlets.', builds: ['Ordering apps', 'ERP', 'Loyalty'], icon: Utensils },
  { title: 'Maritime & Logistics', desc: 'Fleet tracking, shipment visibility, warehouses and dispatch.', builds: ['Tracking platforms', 'Warehouse ERP', 'Dashboards'], icon: Ship },
  { title: 'Real Estate', desc: 'Listings, lead capture and broker pipelines tied to your CRM.', builds: ['Listing sites', 'CRM', 'Lead automation'], icon: Building2 },
  { title: 'Health & Wellness', desc: 'Booking, patient apps and personalised programmes.', builds: ['Mobile apps', 'Booking', 'CRM'], icon: HeartPulse },
  { title: 'Manufacturing', desc: 'Bills of materials, production planning and quality checks.', builds: ['Odoo MRP', 'Custom modules', 'Reporting'], icon: Factory },
  { title: 'Startups', desc: 'From first prototype to a product investors and customers can use.', builds: ['MVPs', 'Web apps', 'AI tools'], icon: Rocket },
]
