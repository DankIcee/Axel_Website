'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Loader2 } from 'lucide-react'
import { serviceOptions, budgetOptions, photos } from '@/lib/content'
import { PageHero } from '@/components/blocks'
import { cn } from '@/lib/utils'

const formSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email.'),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1, 'Choose what you need.'),
  budget: z.string().min(1, 'Choose a budget range.'),
  message: z.string().min(10, 'A sentence or two helps us prepare.'),
})

type FormData = z.infer<typeof formSchema>

const field =
  'w-full rounded-xl border bg-white px-4 py-3 text-[17px] outline-none transition-shadow placeholder:text-muted-foreground focus:border-primary focus:shadow-[0_0_0_4px_hsl(var(--primary)/0.12)]'

function Choice({ options, value, onPick, label }: { options: string[]; value?: string; onPick: (v: string) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onPick(o)}
          className={cn('chip', value === o && '!border-primary bg-primary/[0.06] !text-primary')}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-2 text-[13px] text-red-600">{msg}</p> : null
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(formSchema), defaultValues: { service: '', budget: '' } })

  // Prefill from the home page's "Tell us about your project" box
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const brief = q.get('brief')
    const service = q.get('service')
    if (brief) setValue('message', brief)
    if (service && serviceOptions.includes(service)) setValue('service', service)
  }, [setValue])

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <section className="flex min-h-[80vh] items-center justify-center px-6 pb-24 pt-32 text-center">
        <div className="max-w-md">
          <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#28c840] text-white">
            <Check className="h-8 w-8" strokeWidth={2.5} aria-hidden />
          </span>
          <h1 className="text-headline">Thank you.</h1>
          <p className="text-lead mt-4 text-muted-foreground">Your message is on its way. We&apos;ll be in touch soon.</p>
          <Link href="/" className="btn-secondary mt-8">Back to home</Link>
        </div>
      </section>
    )
  }

  return (
    <>
    <PageHero
      eyebrow="Start a project"
      title="Tell us what you’re building."
      intro="A few details help us come back with a useful answer and a clear quote."
      image={photos.officeWoman}
    />
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="mb-8 text-center text-[15px] text-muted-foreground">
          Prefer email? <a href="mailto:contact@asyxa.com" className="text-primary hover:underline">contact@asyxa.com</a>
        </p>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
          <fieldset className="card space-y-4 p-6 sm:p-8">
            <legend className="sr-only">About you</legend>
            <h2 className="text-[19px] font-semibold tracking-tight">About you</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input id="name" placeholder="Name" autoComplete="name" className={field} {...register('name')} aria-invalid={!!errors.name} />
                <FieldError msg={errors.name?.message} />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input id="email" type="email" placeholder="Email" autoComplete="email" className={field} {...register('email')} aria-invalid={!!errors.email} />
                <FieldError msg={errors.email?.message} />
              </div>
              <div>
                <label htmlFor="company" className="sr-only">Company (optional)</label>
                <input id="company" placeholder="Company (optional)" autoComplete="organization" className={field} {...register('company')} />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Phone (optional)</label>
                <input id="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className={field} {...register('phone')} />
              </div>
            </div>
          </fieldset>

          <fieldset className="card space-y-4 p-6 sm:p-8">
            <legend className="sr-only">Your project</legend>
            <h2 className="text-[19px] font-semibold tracking-tight">What do you need?</h2>
            <Choice label="Service" options={serviceOptions} value={watch('service')} onPick={(v) => setValue('service', v, { shouldValidate: true })} />
            <FieldError msg={errors.service?.message} />

            <h2 className="pt-4 text-[19px] font-semibold tracking-tight">Budget</h2>
            <Choice label="Budget" options={budgetOptions} value={watch('budget')} onPick={(v) => setValue('budget', v, { shouldValidate: true })} />
            <FieldError msg={errors.budget?.message} />

            <h2 className="pt-4 text-[19px] font-semibold tracking-tight">
              <label htmlFor="message">Project details</label>
            </h2>
            <textarea
              id="message"
              rows={5}
              placeholder="Goals, timeline, links to anything similar you like…"
              className={cn(field, 'resize-none')}
              {...register('message')}
              aria-invalid={!!errors.message}
            />
            <FieldError msg={errors.message?.message} />
          </fieldset>

          {status === 'error' && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-700">
              That didn&apos;t send. Please try again, or email contact@asyxa.com.
            </p>
          )}

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-4 text-[17px] disabled:opacity-60">
            {status === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</> : 'Send'}
          </button>
        </form>
      </div>
    </section>
    </>
  )
}
