import type { ShapeName } from './shapes.ts'

export const SITE = {
  // The bare asyxa.com has no DNS record, so www is the address search engines should use.
  url: 'https://www.asyxa.com',
  email: 'contact@asyxa.com',
  whatsapp: '971543648580',
  /** Change it here if the Calendly link changes. The site itself always links to /book. */
  calendly: 'https://calendly.com/asyxa/30min',
  description:
    'Asyxa builds websites, ERP and CRM systems, mobile apps, AI applications and custom software for companies in the UAE, USA, UK, India, Malaysia and beyond.',
}

/** Opens a WhatsApp chat with the first message already typed. */
export const whatsApp = (message: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`

export type Service = {
  slug: 'websites' | 'erp' | 'crm' | 'mobile' | 'ai' | 'confidential' | 'developers'
  name: string
  /** One sentence for the home page and the services list. */
  short: string
  title: string
  /** For search results; the page heading is `title`. */
  search: string
  lead: string
  ground: string
  dark?: boolean
  shape: ShapeName
  /** Large slots show the portraits; `shape` still draws the icon. */
  face?: boolean
  /** How the home page picker finishes the sentence "I need…" */
  need: string
  /** Names from lib/tech.ts shown on the home page, and the groups listed in full on the service page. */
  chips: string[]
  tech: string[]
  demo: { title: string; text: string }
  detailTitle: string
  details: { name: string; text: string }[]
}

export const SERVICES: Service[] = [
  {
    slug: 'websites',
    name: 'Websites and online shops',
    short: 'WordPress, Shopify, WooCommerce, custom Java and more. We pick the platform that suits what you sell and who looks after the site.',
    title: 'Websites and online shops, made to order',
    search: 'Website and online shop development',
    lead: 'Company sites your team can update, and shops your customers can get through quickly. Built on WordPress, Shopify, WooCommerce, custom Java, or whatever suits you best.',
    ground: '#d3e2f4',
    shape: 'websites',
    need: 'a website',
    chips: ['WordPress', 'Shopify', 'WooCommerce', 'Java', 'Webflow', 'Next.js'],
    tech: ['web', 'shops'],
    demo: {
      title: 'One shop, any brief',
      text: 'Change the colour, the layout or the currency. This sample shop rebuilds itself in place, which is roughly what the first design conversation feels like.',
    },
    detailTitle: 'Ways to build it',
    details: [
      { name: 'WordPress', text: 'For company sites, landing pages and blogs that your own team will edit week to week.' },
      { name: 'Shopify', text: 'The quickest way to a proper shop. Products, payments and delivery on a platform your staff can run without a developer.' },
      { name: 'WooCommerce', text: 'Turns a WordPress site into a shop. A good choice when content and selling belong together, or you want full control of the site.' },
      { name: 'Magento / Adobe Commerce', text: 'For large catalogues, several stores or countries, and pricing rules that differ from one customer to the next.' },
      { name: 'Other shop platforms', text: 'BigCommerce, PrestaShop, OpenCart, Wix, Squarespace and Odoo eCommerce. We build new shops on them and improve existing ones.' },
      { name: 'Headless shops', text: 'A custom storefront in Next.js or React with Shopify or Medusa running the orders behind it, for brands that want their own look.' },
      { name: 'Custom Java', text: 'For sites that do more than show pages, such as customer accounts, bookings, portals or heavy back-office logic.' },
      { name: 'Payments', text: 'Stripe, PayPal, Apple Pay, Google Pay, Klarna, Razorpay and local providers, set up for the countries you sell in.' },
    ],
  },
  {
    slug: 'erp',
    name: 'ERP implementation',
    short: 'Odoo and Zoho, set up around how you work, with custom modules for the parts no standard system covers.',
    title: 'ERP, set up around the way you work',
    search: 'ERP implementation: Odoo and Zoho',
    lead: 'We implement custom Odoo and Zoho, including more than 40 Zoho apps, and write the custom modules your business needs on top.',
    ground: '#dcd8f6',
    shape: 'erp',
    need: 'an ERP',
    chips: ['Odoo', 'Zoho One', 'Zoho People', 'ERPNext', 'SAP Business One', 'QuickBooks'],
    tech: ['erp'],
    demo: {
      title: 'One order, five departments',
      text: 'Place an order and watch it travel. Nobody retypes anything, and the numbers agree because they come from the same place.',
    },
    detailTitle: 'What we implement',
    details: [
      { name: 'Custom Odoo', text: 'Odoo configured for your company, then extended with modules written for the way you already work.' },
      { name: 'Zoho', text: 'More than 40 Zoho apps, from Zoho People for HR to the apps your other departments rely on, connected to each other.' },
      { name: 'Custom modules', text: 'When the standard system stops short, we build the missing part inside it. In Odoo, Zoho or another platform.' },
      { name: 'Other ERP systems', text: 'ERPNext, SAP Business One, Microsoft Dynamics 365, Oracle NetSuite, QuickBooks, Xero, Sage and Tally.' },
      { name: 'Connecting what you have', text: 'Your shop, your accounts, your warehouse and your CRM, passing data to each other instead of through a spreadsheet.' },
    ],
  },
  {
    slug: 'crm',
    name: 'CRM',
    short: 'Zoho, amoCRM, Odoo and others, shaped to your sales process so that keeping it up to date takes seconds.',
    title: 'A CRM that follows your sales process',
    search: 'CRM setup: Zoho, amoCRM and Odoo',
    lead: 'We set up Zoho, amoCRM, Odoo and others with your stages, your fields and your rules. Our developers have worked with many more.',
    ground: '#f1dbe4',
    shape: 'crm',
    need: 'a CRM',
    chips: ['Zoho CRM', 'amoCRM', 'Odoo CRM', 'HubSpot', 'Salesforce', 'Pipedrive'],
    tech: ['crm'],
    demo: {
      title: 'Move a deal, see the month change',
      text: 'Drag a card to another stage, or use its button. The totals above each column follow.',
    },
    detailTitle: 'Where we can help',
    details: [
      { name: 'A first CRM', text: 'Moving from spreadsheets and inboxes to one shared list of customers, deals and next steps.' },
      { name: 'A better fit', text: 'Reworking a CRM you already pay for, so its stages and fields match what your team does.' },
      { name: 'Custom modules', text: 'Extra features built inside Zoho, amoCRM, Odoo or another CRM, for the steps only your company has.' },
      { name: 'Messages in one place', text: 'WhatsApp, email and web forms arriving in the CRM, attached to the right customer.' },
      { name: 'Other CRMs', text: 'HubSpot, Salesforce, Pipedrive, Bitrix24 and Freshsales.' },
    ],
  },
  {
    slug: 'mobile',
    name: 'Mobile apps',
    short: 'iPhone and Android apps, native or from one shared codebase, connected to the systems you already run.',
    title: 'Mobile applications, engineered for iOS and Android',
    search: 'Mobile app development for iOS and Android',
    lead: 'We design, build and publish apps for iOS and Android, and connect them to your shop, your ERP or your CRM so they are never on their own.',
    ground: '#f6dccb',
    shape: 'mobile',
    need: 'an app',
    chips: ['iOS', 'Swift', 'Android', 'Kotlin', 'Flutter', 'React Native'],
    tech: ['mobile'],
    demo: {
      title: 'See your app before we build it',
      text: 'Pick what your customers should be able to do. The phone updates as you choose.',
    },
    detailTitle: 'Ways to build it',
    details: [
      { name: 'iPhone and iPad', text: 'Native iOS apps in Swift and SwiftUI, when you want the smoothest result on Apple devices.' },
      { name: 'Android', text: 'Native Android apps in Kotlin, for phones and tablets of every size.' },
      { name: 'Both at once', text: 'One codebase in Flutter or React Native for both stores, which suits most business apps and most budgets.' },
      { name: 'Everything behind it', text: 'Accounts, payments, notifications and the server they talk to, connected to your existing systems.' },
      { name: 'Getting into the stores', text: 'We prepare the listings and take the app through App Store and Google Play review.' },
    ],
  },
  {
    slug: 'ai',
    name: 'Custom AI applications',
    short: 'Applications that read, sort, draft and answer, built around one real job in your company.',
    title: 'Custom applications that put AI to work',
    search: 'Custom AI application development',
    lead: 'We build applications for companies that want to use AI on something specific: reading documents, sorting requests, answering questions from their own data.',
    ground: '#d2e7e3',
    shape: 'ai',
    need: 'an AI tool',
    chips: ['Claude', 'OpenAI', 'Google Gemini', 'LangChain', 'n8n', 'Python'],
    tech: ['ai'],
    demo: {
      title: 'From a page of text to a finished record',
      text: 'Pick a document. Select any field to see exactly which words it came from, so a person can check the answer in a second.',
    },
    detailTitle: 'Good first projects',
    details: [
      { name: 'Reading', text: 'Invoices, forms, CVs and contracts turned into records in the systems you already use.' },
      { name: 'Sorting', text: 'Incoming messages and requests routed to the right person, with the key details pulled out.' },
      { name: 'Answering', text: 'Questions answered from your own documents and data, with the source shown beside the answer.' },
      { name: 'Automating', text: 'Repeated steps between your systems handled by n8n, Zapier, Make or our own code.' },
    ],
  },
  {
    slug: 'confidential',
    name: 'Confidential applications',
    short: 'Some of our work never appears on this site. If yours should be the same, tell us at the start.',
    title: 'Applications we build and never mention',
    search: 'Confidential software development',
    lead: 'Some clients need software that nobody else knows about. We build confidential applications, and we keep them that way.',
    ground: '#171b47',
    dark: true,
    shape: 'confidential',
    need: 'something private',
    chips: [],
    tech: [],
    demo: {
      title: 'A recent project, in full',
      text: 'Everything we are able to tell you about it. You are welcome to try the black bars.',
    },
    detailTitle: 'How to start quietly',
    details: [
      { name: 'Keep the first message vague', text: 'You only need to say that the project is confidential. Leave the details out of the form.' },
      { name: 'Agree the terms first', text: 'Tell us what has to stay private and who may know. We settle that before you explain the project.' },
      { name: 'Expect no publicity', text: 'Your name and your project stay off our website and out of our conversations with other clients.' },
    ],
  },
  {
    slug: 'developers',
    name: 'Dedicated developers',
    short: 'Hire our developers by the month. They work on your projects, as part of your team.',
    title: 'Your own developers, month by month',
    search: 'Hire dedicated developers by the month',
    lead: 'Hire dedicated developers from Asyxa on a monthly basis. They work on your projects, alongside your people, for as long as you need them.',
    ground: '#f2e5c6',
    shape: 'developers',
    face: true,
    need: 'a developer',
    chips: ['Odoo', 'Zoho One', 'Java', 'React', 'Swift', 'Python'],
    tech: ['code', 'mobile', 'data'],
    demo: {
      title: 'Plan the team you need',
      text: 'Choose who you need and for how long. When it looks right, send us the plan and we will take it from there.',
    },
    detailTitle: 'When it makes sense',
    details: [
      { name: 'More work than people', text: 'Your own team is good and simply full. Add hands for the months you need them.' },
      { name: 'A skill you lack', text: 'You need an Odoo, Zoho, Java or Shopify developer for a while, and hiring one permanently would be too much.' },
      { name: 'No team at all', text: 'You have software to build and look after, and would rather not run a hiring process first.' },
    ],
  },
]

export const service = (slug: Service['slug']) => SERVICES.find((s) => s.slug === slug)!

/** A picture in public/work. `phone` ones are 520 by 1125, the rest are 16 by 10. */
export type Shot = { src: string; text: string; phone?: boolean }

export type Project = {
  id: 'shipcomarine' | 'naas' | 'sierra' | 'immune'
  name: string
  kind: string
  text: string
  status: 'Completed' | 'Under development'
  ground: string
  /** One line under the name on the project's own page. */
  headline?: string
  client?: string
  link?: string
  /** The first is the main picture. Projects without any use a drawing. */
  shots?: Shot[]
  /** Before and after. `size` is the length of the bar, in percent. */
  results?: { title: string; note?: string; rows: { name: string; bars: { name: string; value: string; size: number }[] }[] }
  /** What the project had to do, in more detail. */
  points: { name: string; text: string }[]
  /** Names from lib/tech.ts where possible, so logos appear. */
  tech: string[]
  service: Service['slug']
}

export const PROJECTS: Project[] = [
  {
    id: 'shipcomarine',
    name: 'Shipcomarine',
    kind: 'Marine supply website',
    headline: 'A ship supplier that clients find on their own',
    text: 'The website of a Dubai ship supplier, built so that fleet managers find it, see what it delivers and get in touch.',
    status: 'Completed',
    ground: '#bcd3ea',
    client: 'Shipco Marine',
    link: 'https://shipcomarine.com',
    shots: [
      { src: 'shipcomarine', text: 'The home page of Shipco Marine' },
      { src: 'shipcomarine-services', text: 'Every service has its own page' },
      { src: 'shipcomarine-phone', text: 'The same site on a phone', phone: true },
    ],
    results: {
      title: 'Six times the clients',
      rows: [
        { name: 'Clients through the website', bars: [{ name: 'Before', value: '12', size: 16.4 }, { name: 'In 2026', value: '73+', size: 100 }] },
      ],
    },
    points: [
      { name: 'What and where, first', text: 'Ships order under time pressure. The site answers two questions straight away: what Shipco supplies, and in which ports.' },
      { name: 'First on Google', text: 'We rebuilt the pages around what fleet managers search for. The better SEO took the site to first place on Google, and new enquiries followed.' },
      { name: 'One tap to a person', text: 'WhatsApp, email and phone are always within reach, on a computer and on deck.' },
    ],
    tech: ['WordPress', 'Elementor', 'PHP', 'SEO', 'Cloudflare'],
    service: 'websites',
  },
  {
    id: 'sierra',
    name: 'Sierra',
    kind: 'AI recruitment tool',
    headline: 'From up to three hours per CV to eight seconds',
    text: 'An AI tool that turns any candidate’s CV into a finished, branded Word document in eight seconds.',
    status: 'Completed',
    ground: '#c5e3de',
    client: 'NAAS Group',
    shots: [
      { src: 'sierra', text: 'Upload a CV, choose a form, press one button' },
      { src: 'sierra-output', text: 'Sample output for a made-up candidate' },
      { src: 'sierra-booking', text: 'Room booking, designed for the same login' },
      { src: 'sierra-documents', text: 'A library for original and finished CVs' },
    ],
    results: {
      title: '98% cheaper per CV',
      note: 'The outside cost is $300 divided by a batch of 75 CVs. Sierra’s figure is the AI cost per CV, without hosting.',
      rows: [
        { name: 'Cost per CV', bars: [{ name: 'Outside company', value: '$4', size: 100 }, { name: 'Sierra', value: '$0.08', size: 2 }] },
        { name: 'Wait per CV', bars: [{ name: 'Outside company', value: '1 to 3 hours', size: 100 }, { name: 'Sierra', value: '8 seconds', size: 1 }] },
      ],
    },
    points: [
      { name: 'The need', text: 'CVs arrive in every layout imaginable. Before a client sees one, it has to be rebuilt in the firm’s own format. An outside company did that work, and each CV took one to three hours to come back.' },
      { name: 'What we built', text: 'AI reads the CV and sorts it into sections, keeping the candidate’s own words. Sierra finds the photo, applies the NAAS template and names the file. The recruiter gets a Word document that is still easy to edit.' },
      { name: 'Built once, not billed again', text: 'The old way charged for every batch. A batch that used to cost $300 now uses about $6 of AI.' },
      { name: 'Private by design', text: 'CVs are personal data, so Sierra sits behind Cloudflare and every working page needs a staff login.' },
    ],
    tech: ['AI document reading', 'PDF', 'Microsoft Word', 'Cloudflare'],
    service: 'ai',
  },
  {
    id: 'immune',
    name: 'Immune.ae',
    kind: 'Shopify supplement shop',
    headline: 'Natural health, made easy to shop',
    text: 'A Shopify store for supplements, superfoods and skin care, where people shop by what they want to feel.',
    status: 'Completed',
    ground: '#d3e6c9',
    client: 'Immune',
    link: 'https://www.immune.ae',
    shots: [
      { src: 'immune', text: 'The full range, with filters beside it' },
      { src: 'immune-goals', text: 'Best sellers, sorted by goal' },
      { src: 'immune-phone', text: 'The same shop on a phone', phone: true },
    ],
    points: [
      { name: 'Shop by goal', text: 'Most people know what they want to feel, not what the product is called. The shop starts with goals such as immunity, energy and detox.' },
      { name: 'Quick to narrow down', text: 'Filters for brand, age group, price and availability bring the range down to the few products that fit.' },
      { name: 'Run by the owner', text: 'Products, prices and orders live in Shopify, so the team looks after the shop without calling a developer.' },
      { name: 'More ways to sell', text: 'Affiliates and wholesalers can sign up on the site, and a mailing list brings customers back.' },
    ],
    tech: ['Shopify', 'Liquid', 'Klaviyo', 'GoAffPro'],
    service: 'websites',
  },
  {
    id: 'naas',
    name: 'Naas Trading',
    kind: 'Trading platform',
    text: 'An enterprise trading platform built around live market data.',
    status: 'Completed',
    ground: '#cfc9f2',
    points: [
      { name: 'Live prices', text: 'Market data streams in continuously and stays readable while it moves.' },
      { name: 'Made for all-day use', text: 'An interface for people who trade for a living and keep it open from morning to close.' },
    ],
    tech: ['React', 'Node.js', 'Redis'],
    service: 'websites',
  },
]

export const BUDGETS = ['Not sure yet', 'Up to $1K', '$1K to $2.5K', '$2.5K to $5K', '$5K to $10K', '$10K to $20K', 'More than $20K']
