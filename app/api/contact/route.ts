import { enquiryEmail, readEnquiry } from '@/lib/enquiry'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'The form could not be read.' }, { status: 400 })
  }

  // People never see this field; automated senders fill it in.
  if ((body as { website?: unknown } | null)?.website) return Response.json({ ok: true })

  const { value, errors } = readEnquiry(body)
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 })

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return Response.json({ error: 'not-sent' }, { status: 500 })
  }

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Asyxa Contact Form <noreply@asyxa.com>',
        to: ['khasim.a@asyxa.com'],
        reply_to: value.email,
        ...enquiryEmail(value),
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!sent.ok) throw new Error(`Resend answered ${sent.status}`)
    return Response.json({ ok: true })
  } catch (error) {
    console.error('Contact form:', error instanceof Error ? error.message : 'unknown error')
    return Response.json({ error: 'not-sent' }, { status: 502 })
  }
}
