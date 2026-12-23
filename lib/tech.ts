export type Item = [name: string, icon?: string]
export type TechGroup = { id: string; name: string; items: Item[] }

/** Icons live in public/brands.svg. Names without one are shown as text. */
export const TECH: TechGroup[] = [
  {
    id: 'shops',
    name: 'Online shops',
    items: [
      ['Shopify', 'shopify'], ['WooCommerce'], ['Magento'], ['BigCommerce', 'bigcommerce'], ['PrestaShop', 'prestashop'],
      ['OpenCart'], ['Wix', 'wix'], ['Squarespace', 'squarespace'], ['Odoo eCommerce', 'odoo'], ['Medusa', 'medusa'], ['Stripe', 'stripe'], ['PayPal', 'paypal'],
      ['Apple Pay', 'applepay'], ['Google Pay', 'googlepay'], ['Klarna', 'klarna'], ['Razorpay', 'razorpay'],
    ],
  },
  {
    id: 'web',
    name: 'Websites',
    items: [
      ['WordPress', 'wordpress'], ['Elementor', 'elementor'], ['Webflow', 'webflow'], ['Framer', 'framer'], ['Drupal', 'drupal'], ['Joomla', 'joomla'], ['Ghost', 'ghost'],
      ['Next.js', 'nextdotjs'], ['React', 'react'], ['Vue', 'vuedotjs'], ['Nuxt', 'nuxt'], ['Angular', 'angular'], ['Svelte', 'svelte'], ['Astro', 'astro'],
      ['Tailwind CSS', 'tailwindcss'], ['Three.js', 'threedotjs'], ['Sanity', 'sanity'], ['Strapi', 'strapi'], ['Contentful', 'contentful'],
    ],
  },
  {
    id: 'erp',
    name: 'ERP',
    items: [
      ['Odoo', 'odoo'], ['Zoho One', 'zoho'], ['Zoho People', 'zoho'], ['Zoho Books', 'zoho'], ['Zoho Inventory', 'zoho'], ['Zoho Payroll', 'zoho'], ['Zoho Projects', 'zoho'],
      ['Zoho Creator', 'zoho'], ['Zoho Analytics', 'zoho'], ['ERPNext', 'erpnext'], ['SAP Business One', 'sap'], ['Microsoft Dynamics 365'], ['Oracle NetSuite'],
      ['QuickBooks', 'quickbooks'], ['Xero', 'xero'], ['Sage', 'sage'], ['Tally'],
    ],
  },
  {
    id: 'crm',
    name: 'CRM',
    items: [
      ['Zoho CRM', 'zoho'], ['amoCRM'], ['Odoo CRM', 'odoo'], ['HubSpot', 'hubspot'], ['Salesforce'], ['Pipedrive'], ['Bitrix24'], ['Freshsales'], ['Zoho Desk', 'zoho'],
      ['Zendesk', 'zendesk'], ['Mailchimp', 'mailchimp'], ['WhatsApp Business', 'whatsapp'], ['Telegram', 'telegram'], ['Airtable', 'airtable'],
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile apps',
    items: [
      ['iOS', 'apple'], ['Swift', 'swift'], ['SwiftUI', 'swift'], ['Android', 'android'], ['Kotlin', 'kotlin'], ['Flutter', 'flutter'], ['React Native', 'react'], ['Expo', 'expo'],
      ['Ionic', 'ionic'], ['Firebase', 'firebase'], ['App Store', 'appstore'], ['Google Play', 'googleplay'],
    ],
  },
  {
    id: 'ai',
    name: 'AI and automation',
    items: [
      ['Claude', 'claude'], ['OpenAI'], ['Google Gemini', 'googlegemini'], ['Llama', 'meta'], ['Hugging Face', 'huggingface'], ['LangChain', 'langchain'], ['Ollama', 'ollama'],
      ['PyTorch', 'pytorch'], ['TensorFlow', 'tensorflow'], ['n8n', 'n8n'], ['Zapier', 'zapier'], ['Make', 'make'],
    ],
  },
  {
    id: 'code',
    name: 'Languages and frameworks',
    items: [
      ['Java', 'openjdk'], ['Spring Boot', 'springboot'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Node.js', 'nodedotjs'], ['NestJS', 'nestjs'], ['Express', 'express'],
      ['Python', 'python'], ['Django', 'django'], ['FastAPI', 'fastapi'], ['Flask', 'flask'], ['PHP', 'php'], ['Laravel', 'laravel'], ['.NET', 'dotnet'], ['C#'], ['Go', 'go'],
      ['Ruby on Rails', 'rubyonrails'], ['GraphQL', 'graphql'],
    ],
  },
  {
    id: 'data',
    name: 'Data and hosting',
    items: [
      ['Cloudflare', 'cloudflare'], ['AWS'], ['Google Cloud', 'googlecloud'], ['Microsoft Azure'], ['Vercel', 'vercel'], ['DigitalOcean', 'digitalocean'], ['Docker', 'docker'],
      ['Kubernetes', 'kubernetes'], ['PostgreSQL', 'postgresql'], ['MySQL', 'mysql'], ['MongoDB', 'mongodb'], ['Redis', 'redis'], ['SQLite', 'sqlite'], ['Supabase', 'supabase'],
      ['Elasticsearch', 'elasticsearch'], ['GitHub', 'github'],
    ],
  },
]

/** [name, icon] pairs picked by name, for short lists. */
export const pick = (...names: string[]): Item[] =>
  names.map((n) => TECH.flatMap((g) => g.items).find(([name]) => name === n) ?? [n])

export const techGroups = (...ids: string[]) => TECH.filter((g) => ids.includes(g.id))

/** Shown by logo on the cloudflare.com homepage, checked 22 December 2026. */
export const CLOUDFLARE_USERS = [
  { name: 'Shopify', icon: 'shopify' },
  { name: 'Uber', icon: 'uber', wordmark: true },
  { name: 'Stripe', icon: 'stripe' },
  { name: 'Garmin', icon: 'garmin', wordmark: true },
  { name: 'HubSpot', icon: 'hubspot' },
  { name: 'Atlassian', icon: 'atlassian' },
  { name: 'Asana', icon: 'asana' },
  { name: 'Indeed', icon: 'indeed' },
]
