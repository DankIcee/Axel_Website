'use client'

import { useSearchParams } from 'next/navigation'
import { useRef, useState, type FormEvent } from 'react'
import { readEnquiry, type Errors } from '@/lib/enquiry'
import { BUDGETS, SERVICES, SITE } from '@/lib/site'
import { Glyph } from './glyph'
import { useLang } from './lang'

export function ContactForm() {
  const { t } = useLang()
  const params = useSearchParams()
  const team = params.get('team')?.slice(0, 200)
  const [services, setServices] = useState<string[]>(() => SERVICES.map((s) => s.slug as string).filter((s) => s === params.get('service')))
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const form = useRef<HTMLFormElement>(null)

  const show = (found: Errors) => {
    setErrors(found)
    const first = Object.keys(found)[0]
    form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    const data = new FormData(form.current!)
    const body = { ...Object.fromEntries(data), services: data.getAll('services') }
    const { errors: found } = readEnquiry(body)
    if (Object.keys(found).length) return show(found)
    setErrors({})
    setState('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (res.ok) return setState('sent')
      const answer = await res.json().catch(() => ({}))
      setState(answer.errors ? 'idle' : 'failed')
      if (answer.errors) show(answer.errors)
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="form form-sent" role="status">
        <h2 className="h2">{t('Your message is on its way')}</h2>
        <p className="lead">{t('We will reply to the email address you gave us. If you think of something else, write to {email}.', { email: SITE.email })}</p>
      </div>
    )
  }

  const describe = (key: keyof Errors) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined })
  const problem = (key: keyof Errors) => errors[key] && <span className="problem" id={`${key}-error`}>{t(errors[key])}</span>

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <fieldset>
        <legend>{t('What do you need?')}</legend>
        <div className="needs">
          {SERVICES.map((s) => (
            <label key={s.slug}>
              <input
                type="checkbox"
                name="services"
                value={s.slug}
                checked={services.includes(s.slug)}
                onChange={(e) => setServices(e.target.checked ? [...services, s.slug] : services.filter((x) => x !== s.slug))}
              />
              <span>
                <Glyph name={s.shape} />
                {t(s.name)}
              </span>
            </label>
          ))}
        </div>
        {services.includes('confidential') && <p className="hint">{t('Leave the details out for now. It is enough to say that the project is confidential.')}</p>}
      </fieldset>
      <label className="field">
        <span>{t('About the project')}</span>
        <textarea name="message" rows={5} defaultValue={team ? `${t('Developers: {team}.', { team })}\n` : ''} {...describe('message')} />
        {problem('message')}
      </label>
      <div className="pair">
        <label className="field">
          <span>{t('Your name')}</span>
          <input name="name" autoComplete="name" {...describe('name')} />
          {problem('name')}
        </label>
        <label className="field">
          <span>{t('Email')}</span>
          <input name="email" type="email" autoComplete="email" {...describe('email')} />
          {problem('email')}
        </label>
        <label className="field">
          <span>{t('Company')} <small>{t('optional')}</small></span>
          <input name="company" autoComplete="organization" {...describe('company')} />
          {problem('company')}
        </label>
        <label className="field">
          <span>{t('Phone')} <small>{t('optional')}</small></span>
          <input name="phone" type="tel" autoComplete="tel" {...describe('phone')} />
          {problem('phone')}
        </label>
      </div>
      <fieldset>
        <legend>{t('Budget in US dollars')}</legend>
        <div className="segments wrapped">
          {BUDGETS.map((b, i) => (
            <label key={b}>
              <input type="radio" name="budget" value={b} defaultChecked={i === 0} />
              <span>{t(b)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="trap" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="send">
        <button className="button" disabled={state === 'sending'}>{state === 'sending' ? t('Sending') : t('Send message')}</button>
        <p role="alert">
          {state === 'failed' && <>{t('The message was not sent. Try again, or email')} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}
        </p>
      </div>
    </form>
  )
}
