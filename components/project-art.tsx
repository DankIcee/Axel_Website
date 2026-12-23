import { ViewTransition } from 'react'
import type { Translate } from '@/lib/i18n'
import type { Project, Shot } from '@/lib/site'

/** A market session, one bar at a time. */
function Market() {
  const steps = [0, 26, -14, 34, 12, -30, 22, 40, -18, 30, 14, -26, 44, 18, -12, 36]
  let level = 430
  return (
    <>
      {steps.map((s, i) => {
        const from = level
        level -= s
        const top = Math.min(from, level)
        const x = 46 + i * 47
        const up = s >= 0
        return (
          <g key={i}>
            <path d={`M${x} ${top - 26 - (i % 3) * 9}V${Math.max(from, level) + 24 + (i % 4) * 7}`} stroke="#4338ae" strokeWidth={4} strokeLinecap="round" />
            <rect x={x - 14} y={top - 6} width={28} height={Math.abs(s) + 26} rx={9} fill={up ? '#4338ae' : '#f4f2ff'} stroke="#4338ae" strokeWidth={4} />
          </g>
        )
      })}
    </>
  )
}

/** A screenshot in a plain browser window or phone. */
export function Frame({ shot, t, lazy = true }: { shot: Shot; t?: Translate; lazy?: boolean }) {
  return (
    <div className="frame" data-phone={shot.phone}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/work/${shot.src}.webp`} width={shot.phone ? 520 : 1440} height={shot.phone ? 1125 : 900} alt={t ? t(shot.text) : ''} loading={lazy ? 'lazy' : undefined} />
    </div>
  )
}

/** Fills its box with the project's picture. With `morph`, the picture travels to wherever the next page shows it. */
export function ProjectArt({ p, morph = false }: { p: Project; morph?: boolean }) {
  if (!p.shots) {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="art" fill="none" aria-hidden="true">
        <Market />
      </svg>
    )
  }
  const frame = <Frame shot={p.shots[0]} />
  return <div className="art art-shot" aria-hidden="true">{morph ? <ViewTransition name={`shot-${p.id}`} share="morph" default="none">{frame}</ViewTransition> : frame}</div>
}
