import type { Translate } from '@/lib/i18n'
import { CLOUDFLARE_USERS } from '@/lib/tech'
import { Brand } from './tech-list'

/** Requests on the left, your application on the right. Hostile ones stop at the gate. */
export function CloudflareGate({ t }: { t: Translate }) {
  const lines = Array.from({ length: 15 }, (_, i) => ({ y: 24 + i * 28, blocked: [2, 5, 6, 10, 13].includes(i) }))
  return (
    <figure className="gate">
      <svg viewBox="0 0 640 440" role="img" aria-label={t('Lines of traffic reach Cloudflare. Hostile requests stop there and the rest continue to your application.')}>
        {lines.map(({ y, blocked }, i) =>
          blocked ? (
            <g key={i} className="gate-bad">
              <path pathLength={1} d={`M0 ${y}H316`} />
              <circle cx={316} cy={y} r={7} />
            </g>
          ) : (
            <path key={i} pathLength={1} className="gate-good" d={`M0 ${y}H372C470 ${y} 450 ${172 + i * 6.6} 548 ${172 + i * 6.6}H580`} />
          ),
        )}
        <rect x={326} y={4} width={30} height={432} rx={15} className="gate-wall" />
        <rect x={562} y={146} width={74} height={148} rx={22} className="gate-app" />
        <circle cx={341} cy={220} r={50} className="gate-badge" />
        <use href="/brands.svg#cloudflare" x={307} y={186} width={68} height={68} className="gate-logo" />
      </svg>
      <figcaption>
        <span>{t('All traffic')}</span>
        <span>Cloudflare</span>
        <span>{t('Your app')}</span>
      </figcaption>
    </figure>
  )
}

export function CloudflareUsers({ t }: { t: Translate }) {
  return (
    <div className="users">
      <p>{t('Cloudflare powers 45% of the Fortune 500. These companies use it too:')}</p>
      <ul>
        {CLOUDFLARE_USERS.map((c) => (
          <li key={c.name} data-wordmark={c.wordmark}>
            <Brand icon={c.icon} />
            <span className={c.wordmark ? 'sr' : undefined}>{c.name}</span>
          </li>
        ))}
      </ul>
      <p className="demo-note">{t('Customers of Cloudflare, not of Asyxa. Source: cloudflare.com, December 2026.')}</p>
    </div>
  )
}
