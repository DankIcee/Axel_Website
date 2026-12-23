'use client'

import { useState } from 'react'
import { LETTERS } from '@/lib/letters'
import { useLang } from '../lang'

export function ReaderDemo() {
  const { t, lang } = useLang()
  const docs = LETTERS[lang]
  const [index, setIndex] = useState(0)
  const [field, setField] = useState<string | null>(null)
  const doc = docs[index]
  const fields = doc.parts.filter((p): p is [string, string, string] => p.length === 3)

  return (
    <div className="reader">
      <div className="segments" role="group" aria-label={t('Document')}>
        {docs.map((d, i) => (
          <label key={d.name}>
            <input type="radio" name="doc" checked={i === index} onChange={() => (setIndex(i), setField(null))} />
            <span>{d.name}</span>
          </label>
        ))}
      </div>
      <div className="reader-in" key={index}>
        <div className="paper">
          {doc.parts.map((p, i) =>
            p.length === 3 ? (
              <mark key={i} data-on={field === p[1]} data-dim={field !== null && field !== p[1]} style={{ animationDelay: `${250 + fields.indexOf(p) * 190}ms` }}>
                {p[0]}
              </mark>
            ) : (
              <span key={i}>{p[0]}</span>
            ),
          )}
        </div>
        <div className="record">
          <ul>
            {fields.map(([, name, value], i) => (
              <li key={name} style={{ animationDelay: `${420 + i * 190}ms` }}>
                <button type="button" aria-pressed={field === name} onClick={() => setField(field === name ? null : name)}>
                  <span>{name}</span>
                  <strong>{value}</strong>
                </button>
              </li>
            ))}
          </ul>
          <p>{doc.to}</p>
        </div>
      </div>
      <p className="demo-note">{t('Prepared examples that show the idea. No AI model is running on this page.')}</p>
    </div>
  )
}
