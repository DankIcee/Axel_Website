import type { Project } from '@/lib/site'

const wave = (y: number, amp: number, phase: number) =>
  `M-20 ${y}` +
  Array.from({ length: 21 }, (_, i) => {
    const x = i * 42
    return `L${x} ${(y + Math.sin(i * 0.55 + phase) * amp + Math.sin(i * 0.21 + phase * 2) * amp * 0.8).toFixed(1)}`
  }).join('')

/** Sea chart: depth contours, a route, and the ships on it. */
function Sea() {
  return (
    <>
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={wave(40 + i * 46, 16 + i * 1.6, i * 0.34)} stroke="#4a78b5" strokeOpacity={0.22 + i * 0.03} strokeWidth={2} />
      ))}
      <path d="M90 520C230 470 210 300 380 300S560 170 720 90" stroke="#1d2f86" strokeWidth={5} strokeDasharray="1 15" strokeLinecap="round" />
      {[[152, 487, 62], [300, 318, 56], [548, 214, 48]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0-42C15-26 17-8 17 32a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-6C-17-8-15-26 0-42Z" fill="#1d2f86" />
          <path d="M-8 2H8M-8 13H8M-8 24H8" stroke="#bcd3ea" strokeWidth={5} />
        </g>
      ))}
      <circle cx={720} cy={90} r={15} fill="#eceef4" stroke="#1d2f86" strokeWidth={9} />
    </>
  )
}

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

/** Ridges fading into the distance. */
function Ridges() {
  const layers = [
    ['#e3aebb', 'M0 330 110 210 190 280 320 120 430 260 520 190 640 300 800 170V600H0Z'],
    ['#cb8397', 'M0 420 140 300 240 390 380 250 500 380 610 310 800 430V600H0Z'],
    ['#93506f', 'M0 500 120 430 260 500 420 370 560 490 680 420 800 500V600H0Z'],
    ['#4a2a55', 'M0 570 180 500 330 560 520 480 680 560 800 520V600H0Z'],
  ]
  return (
    <>
      <circle cx={560} cy={150} r={62} fill="#fbeef0" />
      {layers.map(([fill, d]) => (
        <path key={fill} d={d} fill={fill} stroke={fill} strokeWidth={26} strokeLinejoin="round" />
      ))}
    </>
  )
}

/** Capsules, sorted for one person. */
function Capsules() {
  return (
    <>
      {Array.from({ length: 35 }, (_, i) => {
        const col = i % 7
        const row = Math.floor(i / 7)
        const x = 70 + col * 110
        const y = 70 + row * 116
        const picked = [9, 16, 18, 24, 26].includes(i)
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${picked ? 45 : 0})`}>
            <rect x={-19} y={-42} width={38} height={84} rx={19} fill={picked ? '#f3fbf8' : '#a5d0c4'} />
            {picked && <path d="M-19 0V23a19 19 0 0 0 38 0V0Z" fill="#17695a" />}
          </g>
        )
      })}
    </>
  )
}

const ART = { shipcomarine: Sea, naas: Market, sierra: Ridges, immune: Capsules }

export function ProjectArt({ id }: { id: Project['id'] }) {
  const Art = ART[id]
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="art" fill="none" aria-hidden="true">
      <Art />
    </svg>
  )
}
