'use client'

import { useState } from 'react'
import { useLang } from '../lang'

const REPLIES = ['That one stays private.', 'Still private.', 'You are persistent. We like that.', 'If it were your project, you would be glad.']

export function RedactedDemo() {
  const { t } = useLang()
  const [tries, setTries] = useState(0)
  const bar = (width: number, label: string) => (
    <button key={label} type="button" className="bar" style={{ width: `${width}em` }} aria-label={t('{label}, hidden', { label: t(label) })} onClick={() => setTries(tries + 1)} />
  )
  return (
    <div className="redacted">
      <dl>
        <div><dt>{t('Client')}</dt><dd>{bar(9, 'Client name')}</dd></div>
        <div><dt>{t('Country')}</dt><dd>{bar(5, 'Country')}</dd></div>
        <div><dt>{t('What it does')}</dt><dd>{t('An application that')} {bar(7, 'What it does')} {t('for')} {bar(4, 'Who it is for')} {t('without')} {bar(10, 'What it avoids')}</dd></div>
        <div><dt>{t('Built with')}</dt><dd>{bar(6, 'Technology')} {t('and')} {bar(4, 'More technology')}</dd></div>
        <div><dt>{t('Built by')}</dt><dd>Asyxa</dd></div>
      </dl>
      <p role="status" key={tries}>{tries > 0 && t(REPLIES[Math.min(tries, REPLIES.length) - 1])}</p>
    </div>
  )
}
