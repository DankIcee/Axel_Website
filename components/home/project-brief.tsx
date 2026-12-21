'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Search } from 'lucide-react'
import { quickStarts } from '@/lib/content'

// Hero input: hands the visitor's words (and an optional service) to the contact form.
export function ProjectBrief() {
  const router = useRouter()
  const [brief, setBrief] = useState('')

  const go = (service?: string) => {
    const q = new URLSearchParams()
    if (brief.trim()) q.set('brief', brief.trim())
    if (service) q.set('service', service)
    router.push(`/contact${q.size ? `?${q}` : ''}`)
  }

  return (
    <div className="w-full max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          go()
        }}
        className="flex items-center gap-2 rounded-full border bg-white p-2 pl-5 border-transparent shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] transition-shadow focus-within:ring-4 focus-within:ring-primary/40"
      >
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
        <label htmlFor="brief" className="sr-only">Tell us about your project</label>
        <input
          id="brief"
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell us about your project…"
          className="min-w-0 flex-1 bg-transparent py-2 text-[17px] outline-none placeholder:text-muted-foreground"
        />
        <button type="submit" className="btn-primary px-5 py-2.5">
          <span className="hidden sm:inline">Continue</span>
          <ArrowRight className="h-4 w-4" aria-hidden />
          <span className="sr-only sm:hidden">Continue</span>
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {quickStarts.map((q) => (
          <button key={q.label} type="button" onClick={() => go(q.service)} className="chip border-white/20 bg-white/10 text-white/85 backdrop-blur hover:border-white/40 hover:text-white">
            {q.label}
          </button>
        ))}
      </div>
    </div>
  )
}
