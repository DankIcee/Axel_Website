import { BUDGETS, SERVICES } from './site.ts'

export type Enquiry = { name: string; email: string; company: string; phone: string; services: string[]; budget: string; message: string }
export type Errors = Partial<Record<keyof Enquiry, string>>

const LIMITS = { name: 120, email: 200, company: 160, phone: 60, message: 5000 }

/** Shared by the form and the server, so both give the same answer. */
export function readEnquiry(input: unknown): { value: Enquiry; errors: Errors } {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>
  const text = (key: keyof typeof LIMITS) => (typeof raw[key] === 'string' ? raw[key].trim() : '')
  const value: Enquiry = {
    name: text('name').replace(/\s+/g, ' '),
    email: text('email'),
    company: text('company'),
    phone: text('phone'),
    services: Array.isArray(raw.services) ? SERVICES.map((s) => s.slug as string).filter((s) => (raw.services as unknown[]).includes(s)) : [],
    budget: BUDGETS.includes(raw.budget as string) ? (raw.budget as string) : BUDGETS[0],
    message: text('message'),
  }
  const errors: Errors = {}
  if (!value.name) errors.name = 'Add your name so we know who to reply to.'
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value.email)) errors.email = 'Add an email address, such as name@company.com.'
  if (!value.message) errors.message = 'Add a line or two about the project.'
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (value[key].length > LIMITS[key]) errors[key] = 'This is too long. Please shorten it.'
  }
  return { value, errors }
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export function enquiryEmail(e: Enquiry) {
  const names = e.services.map((slug) => SERVICES.find((s) => s.slug === slug)!.name).join(', ')
  const rows = [
    ['Name', e.name],
    ['Email', e.email],
    ['Company', e.company],
    ['Phone', e.phone],
    ['Needs', names],
    ['Budget', e.budget],
  ].filter(([, v]) => v)
  return {
    subject: `New project enquiry from ${e.name}`,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${e.message}`,
    html: `<div style="font:16px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#12153a;max-width:600px">
<h1 style="font-size:22px;margin:0 0 20px">New project enquiry</h1>
<table style="border-collapse:collapse;width:100%">${rows
      .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#5a5f80;vertical-align:top;width:90px">${k}</td><td style="padding:8px 0">${escapeHtml(v)}</td></tr>`)
      .join('')}</table>
<p style="margin:20px 0 0;padding:20px;background:#eceef4;border-radius:12px;white-space:pre-wrap">${escapeHtml(e.message)}</p></div>`,
  }
}
