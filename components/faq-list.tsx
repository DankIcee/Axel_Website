import type { FAQ } from '@/lib/faq'
import type { Translate } from '@/lib/i18n'

export function FaqList({ items, t }: { items: typeof FAQ; t: Translate }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} name="faq">
          <summary>{t(f.q)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
          <p>{t(f.a)}</p>
        </details>
      ))}
    </div>
  )
}
