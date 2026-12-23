/**
 * The Asyxa ribbon.
 *
 * The logo is one continuous line that ends in an arrow. Every shape here is
 * the same line, re-routed. Coordinates run from -1 to 1 with y pointing up;
 * z decides which strand passes over the other where the line crosses itself.
 */
export type Vec = [number, number, number]
export type ShapeName =
  | 'logo'
  | 'websites'
  | 'erp'
  | 'crm'
  | 'ai'
  | 'confidential'
  | 'developers'
  | 'work'
  | 'about'
  | 'contact'
  | 'lost'
  | 'mobile'
  | 'zero'
  | 'question'

export type Shape = { path: Vec[]; gap?: [number, number] }

export const RADIUS = 0.079
const DENSE = 900

type Corner = [x: number, y: number, z?: number, radius?: number]

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const dist = (a: Vec, b: Vec) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])

/** Straight runs joined by circular corners, the way the logo is drawn. */
function route(corners: Corner[]): Vec[] {
  const out: Vec[] = []
  corners.forEach(([x, y, z = 0, r = 0], i) => {
    const prev = corners[i - 1]
    const next = corners[i + 1]
    if (!prev || !next || !r) return void out.push([x, y, z])
    const lenIn = Math.hypot(prev[0] - x, prev[1] - y)
    const lenOut = Math.hypot(next[0] - x, next[1] - y)
    const a = [(prev[0] - x) / lenIn, (prev[1] - y) / lenIn]
    const b = [(next[0] - x) / lenOut, (next[1] - y) / lenOut]
    const half = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) / 2
    if (half > 1.55) return void out.push([x, y, z])
    const cut = Math.min(r / Math.tan(half), lenIn * 0.98, lenOut * 0.98)
    const radius = cut * Math.tan(half)
    const mid = [a[0] + b[0], a[1] + b[1]]
    const m = Math.hypot(mid[0], mid[1])
    const reach = radius / Math.sin(half)
    const cx = x + (mid[0] / m) * reach
    const cy = y + (mid[1] / m) * reach
    const start = Math.atan2(y + a[1] * cut - cy, x + a[0] * cut - cx)
    let sweep = Math.atan2(y + b[1] * cut - cy, x + b[0] * cut - cx) - start
    if (sweep > Math.PI) sweep -= Math.PI * 2
    if (sweep < -Math.PI) sweep += Math.PI * 2
    for (let k = 0; k <= 18; k++) {
      const t = start + (sweep * k) / 18
      out.push([cx + Math.cos(t) * radius, cy + Math.sin(t) * radius, z])
    }
  })
  return out
}

/** A smooth curve through every point (centripetal-ish Catmull-Rom). */
function curve(points: Corner[]): Vec[] {
  const p = points.map(([x, y, z = 0]) => [x, y, z] as Vec)
  const at = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))]
  const out: Vec[] = []
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 0; k < 24; k++) {
      const t = k / 24
      out.push(
        [0, 1, 2].map(
          (n) =>
            0.5 *
            (2 * b[n] +
              (c[n] - a[n]) * t +
              (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t +
              (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t),
        ) as Vec,
      )
    }
  }
  out.push(p[p.length - 1])
  return out
}

function arc(cx: number, cy: number, r: number, from: number, to: number, z = 0, zTo = z): Vec[] {
  const steps = Math.max(8, Math.round(Math.abs(to - from) / 6))
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const a = (lerp(from, to, t) * Math.PI) / 180
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, lerp(z, zTo, t)]
  })
}

/** Even spacing along the length, then a light smoothing pass to hide the joins. */
function finish(points: Vec[], smooth = 8): Vec[] {
  const clean = points.filter((p, i) => i === 0 || dist(p, points[i - 1]) > 1e-5)
  const lengths = [0]
  for (let i = 1; i < clean.length; i++) lengths.push(lengths[i - 1] + dist(clean[i - 1], clean[i]))
  const total = lengths[lengths.length - 1]
  let j = 0
  let out: Vec[] = Array.from({ length: DENSE }, (_, i) => {
    const s = (total * i) / (DENSE - 1)
    while (j < lengths.length - 2 && lengths[j + 1] < s) j++
    const t = (s - lengths[j]) / (lengths[j + 1] - lengths[j])
    return [0, 1, 2].map((n) => lerp(clean[j][n], clean[j + 1][n], t)) as Vec
  })
  for (let pass = 0; pass < smooth; pass++) {
    out = out.map((p, i) =>
      i === 0 || i === DENSE - 1
        ? p
        : ([0, 1, 2].map((n) => (out[i - 1][n] + 2 * p[n] + out[i + 1][n]) / 4) as Vec),
    )
  }
  return out
}

/** Logo coordinates, measured on the 960 × 990 artwork. */
const px = (x: number, y: number, z = 0, r = 0): Corner => [(x - 480) / 480, (495 - y) / 480, z, r / 480]

const over = 0.17

function logo(): Shape {
  const legs = route([
    px(111, 597),
    px(316, -133, 0, 130),
    px(952, 777, 0, 97),
    px(793, 888, 0, 97),
    px(394, 308, 0, 42),
    px(262, 815),
  ])
  const swoosh = curve([
    px(262, 815),
    px(222, 905),
    px(145, 946),
    px(66, 912),
    px(46, 835, 0.02),
    px(86, 744, 0.08),
    px(170, 690, over),
    px(300, 663, over),
    px(440, 628, over),
    px(570, 566, over),
    px(690, 470, over),
    px(790, 350, over),
    px(860, 252, over),
    px(916, 172, over),
  ])
  const path = finish([...legs, ...swoosh])
  const nearest = (x: number, y: number) => {
    const [tx, ty] = px(x, y)
    let best = 0
    for (let i = 0; i < DENSE * 0.45; i++) {
      if (Math.hypot(path[i][0] - tx, path[i][1] - ty) < Math.hypot(path[best][0] - tx, path[best][1] - ty)) best = i
    }
    return best / (DENSE - 1)
  }
  return { path, gap: [nearest(712, 436), nearest(764, 510)] }
}

/** A browser window, drawn from its address bar round to the cursor. */
const websites = (): Vec[] =>
  finish([
    ...route([
      [-0.62, 0.36],
      [0.92, 0.36, 0, 0.16],
      [0.92, 0.74, 0, 0.16],
      [-0.92, 0.74, 0, 0.2],
      [-0.92, -0.72, 0, 0.2],
      [0.94, -0.72, 0, 0.24],
      [0.94, -0.12, 0, 0.24],
      [0.5, -0.12],
    ]),
    ...curve([[0.5, -0.12], [0.34, -0.13, 0.04], [0.2, -0.21, 0.06], [0.04, -0.31, 0.06], [-0.16, -0.24, 0.06], [-0.42, 0.02, 0.06]]).slice(1),
  ])

/** Four departments, one line running through all of them. */
const erp = (): Vec[] => {
  const s = 0.36
  const r = 0.27
  const c = s + r
  const lo = -0.07
  const hi = 0.09
  return finish(
    [
      // Starts underneath the arrowhead, so the loop looks closed.
      ...arc(-c, -c, r, 122, 360, hi, lo),
      ...route([[-s, -c, lo], [-s, 0, 0], [-s, c, hi]]),
      ...arc(-c, c, r, 0, 270, hi, lo),
      ...route([[-c, s, lo], [0, s, 0], [c, s, hi]]),
      ...arc(c, c, r, -90, 180, hi, lo),
      ...route([[s, c, lo], [s, 0, 0], [s, -c, hi]]),
      ...arc(c, -c, r, 180, 450, hi, lo),
      ...route([[c, -s, lo], [0.1, -s, 0], [-0.1, -s, 0], [-0.34, -s, 0.16], [-0.98, -s, 0.2]]),
    ],
    10,
  )
}

/** A pipeline: wide at the top, one clear way out at the bottom. */
const crm = (): Vec[] =>
  finish(
    route([
      [-0.9, 0.78],
      [0.96, 0.78, 0, 0.185],
      [0.8, 0.41, 0, 0.185],
      [-0.76, 0.41, 0, 0.185],
      [-0.6, 0.04, 0, 0.185],
      [0.6, 0.04, 0, 0.185],
      [0.44, -0.33, 0, 0.185],
      [0.0, -0.33, 0, 0.17],
      [0.0, -0.98],
    ]),
  )

/** A tangle that comes out as a straight answer. */
const ai = (): Vec[] =>
  finish(
    curve(([
      [-0.98, -0.34, 0],
      [-0.72, -0.56, 0],
      [-0.4, -0.32, 0.1],
      [-0.34, 0.2, 0.16],
      [-0.62, 0.56, 0.04],
      [-0.9, 0.3, -0.06],
      [-0.72, -0.08, -0.08],
      [-0.24, -0.16, 0],
      [0.12, 0.14, 0.12],
      [0.06, 0.56, 0.16],
      [-0.26, 0.62, 0.08],
      [-0.36, 0.32, -0.1],
      [-0.12, -0.02, -0.12],
      [0.26, -0.06, 0],
      [0.62, 0.0, 0.05],
      [0.98, 0.0, 0.05],
    ] as Corner[]).map(([x, y, z]) => [x, y * 1.22 - 0.02, z] as Corner)),
    14,
  )

/** A padlock. The arrow is already inside it. */
const confidential = (): Vec[] =>
  finish([
    ...route([[-0.42, 0.02, -0.16], [-0.42, 0.5, -0.12]]),
    ...arc(0, 0.5, 0.42, 180, 0, -0.12),
    ...route([
      [0.42, 0.5, -0.12],
      [0.42, 0.12, -0.02],
      [0.42, 0.06, 0, 0.05],
      [0.74, 0.06, 0, 0.18],
      [0.74, -0.92, 0, 0.18],
      [-0.74, -0.92, 0, 0.18],
      [-0.74, 0.06, 0, 0.18],
      [0, 0.06, 0.02, 0.16],
      [0, -0.66, 0.02],
    ]),
  ])

/** A person, joining the team. */
const developers = (): Vec[] =>
  finish(
    curve([
      [-0.92, -0.84, -0.04],
      [-0.86, -0.42, -0.04],
      [-0.56, -0.14, -0.05],
      [-0.1, 0.0, -0.06],
      [0.24, 0.2, -0.02],
      [0.34, 0.52, 0],
      [0.18, 0.82, 0],
      [-0.12, 0.88, 0.02],
      [-0.38, 0.68, 0.06],
      [-0.36, 0.36, 0.1],
      [-0.12, 0.1, 0.12],
      [0.12, -0.06, 0.1],
      [0.34, -0.3, 0.06],
      [0.42, -0.62, 0.03],
      [0.62, -0.84, 0.02],
      [0.84, -0.62, 0.02],
      [0.88, -0.28, 0.02],
      [0.88, 0.14, 0.02],
    ]),
    14,
  )

/** Steps, each one built on the last. */
const work = (): Vec[] =>
  finish(
    route([
      [-0.94, -0.78],
      [-0.46, -0.78, 0, 0.16],
      [-0.46, -0.32, 0, 0.16],
      [0.02, -0.32, 0, 0.16],
      [0.02, 0.14, 0, 0.16],
      [0.5, 0.14, 0, 0.16],
      [0.5, 0.92],
    ]),
  )

/** One full turn and onward: build, launch, look after. */
const about = (): Vec[] =>
  finish(
    [
      ...curve([[-0.98, -0.62, 0], [-0.5, -0.66, 0], [0, -0.62, 0]]),
      ...arc(0, 0, 0.62, -90, 250, 0, 0.14).slice(1),
      ...curve([[-0.21, -0.58, 0.14], [0.06, -0.72, 0.16], [0.44, -0.78, 0.16], [0.98, -0.7, 0.16]]).slice(1),
    ],
    16,
  )

/** An envelope, sealed and on its way. */
const contact = (): Vec[] =>
  finish(
    route([
      [-0.8, 0.52, 0.12],
      [-0.02, -0.12, 0.12, 0.12],
      [0.88, 0.62, 0.1, 0.09],
      [0.88, -0.66, 0, 0.18],
      [-0.9, -0.66, 0, 0.18],
      [-0.9, 0.66, 0, 0.18],
      [0.1, 0.66, 0],
      [0.62, 0.66, 0],
    ]),
  )

/** The wrong turn. */
const lost = (): Vec[] =>
  finish(
    curve([
      [-0.98, -0.1, 0],
      [-0.5, -0.12, 0],
      [0.1, -0.1, 0],
      [0.62, 0.0, 0],
      [0.86, 0.36, 0.02],
      [0.6, 0.72, 0.05],
      [0.2, 0.6, 0.1],
      [0.12, 0.2, 0.14],
      [0.14, -0.3, 0.14],
      [-0.1, -0.68, 0.1],
      [-0.44, -0.62, 0.1],
      [-0.56, -0.24, 0.14],
      [-0.56, 0.2, 0.14],
      [-0.56, 0.72, 0.14],
    ]),
    14,
  )

/** A phone, with something being installed on it. */
const mobile = (): Vec[] =>
  finish(
    route([
      [0.24, 0.92],
      [0.56, 0.92, 0, 0.2],
      [0.56, -0.92, 0, 0.2],
      [-0.56, -0.92, 0, 0.2],
      [-0.56, 0.92, 0, 0.2],
      [-0.02, 0.92, 0, 0.17],
      [-0.02, -0.34],
    ]),
  )

/** What we spend on advertising. */
const zero = (): Vec[] =>
  finish(
    Array.from({ length: 121 }, (_, i) => {
      const a = ((62 + (i / 120) * 372) * Math.PI) / 180
      return [Math.cos(a) * 0.6, Math.sin(a) * 0.88, (i / 120) * 0.24] as Vec
    }),
  )

const question = (): Vec[] =>
  finish(
    curve([
      [-0.56, 0.36], [-0.54, 0.66], [-0.3, 0.9], [0.06, 0.92], [0.4, 0.76], [0.52, 0.44], [0.36, 0.14],
      [0.1, -0.06], [0, -0.32], [0, -0.62], [0, -0.96],
    ]),
    14,
  )

export const SHAPES: Record<ShapeName, Shape> = {
  logo: logo(),
  websites: { path: websites() },
  erp: { path: erp() },
  crm: { path: crm() },
  ai: { path: ai() },
  confidential: { path: confidential() },
  developers: { path: developers() },
  work: { path: work() },
  about: { path: about() },
  contact: { path: contact() },
  lost: { path: lost() },
  mobile: { path: mobile() },
  zero: { path: zero() },
  question: { path: question() },
}

/* ---------------------------------------------------------------- profile */

const HEAD = { length: 0.34, half: 0.25, round: 0.075 }

/** Half-width of the rounded arrowhead, d units back from the tip. */
const headTable = Array.from({ length: 160 }, (_, i) => {
  const d = (i / 159) * HEAD.length
  let best = 0
  for (let k = 0; k <= 60; k++) {
    const c = lerp(HEAD.round, HEAD.length - HEAD.round, k / 60)
    const off = HEAD.round ** 2 - (d - c) ** 2
    if (off < 0) continue
    best = Math.max(best, ((HEAD.half - HEAD.round) * k) / 60 + Math.sqrt(off))
  }
  return best
})

const headWidth = (d: number) => {
  if (d >= HEAD.length || d <= 0) return 0
  const f = (d / HEAD.length) * 159
  const i = Math.floor(f)
  return lerp(headTable[i], headTable[Math.min(159, i + 1)], f - i)
}

/** Rounded end, e units in from where the stroke stops. */
const cap = (e: number) => (e <= 0 ? 0 : e >= RADIUS ? RADIUS : Math.sqrt(RADIUS ** 2 - (RADIUS - e) ** 2))

/** Rings along the tube, and floats per ring: x, y, z, half-width, half-depth. */
export const RINGS = 720
export const STRIDE = 5

const pathLength = new WeakMap<Shape, number>()
export function lengthOf(shape: Shape) {
  let total = pathLength.get(shape)
  if (total === undefined) {
    total = 0
    for (let i = 1; i < shape.path.length; i++) total += dist(shape.path[i - 1], shape.path[i])
    pathLength.set(shape, total)
  }
  return total
}

/**
 * Turns a shape into rings. `drawn` (0 to 1) stops the line part-way, with the
 * arrowhead leading, which is how the logo draws itself on load.
 */
export function sampleRings(shape: Shape, drawn = 1, out = new Float32Array(RINGS * STRIDE)) {
  const total = lengthOf(shape)
  const length = Math.max(HEAD.length * 1.05, total * drawn)
  const open = shape.gap ? Math.max(0, Math.min(1, (length - shape.gap[1] * total - 0.5) / 0.4)) : 0
  const gapA = shape.gap ? shape.gap[0] * total : -1
  const gapB = shape.gap ? shape.gap[1] * total : -1
  const mid = (gapA + gapB) / 2
  const from = lerp(mid, gapA, open)
  const to = lerp(mid, gapB, open)

  // Crowd rings where the outline changes quickly: ends, gap and arrowhead.
  const edges: [number, number, number][] = [
    [0, RADIUS * 1.1, 7],
    [length - HEAD.length * 1.08, HEAD.length * 1.08, 6],
  ]
  if (shape.gap) edges.push([gapA - RADIUS, RADIUS * 1.3, 8], [gapB - RADIUS * 0.3, RADIUS * 1.3, 8])
  edges.sort((a, b) => a[0] - b[0])
  const spans: [number, number, number][] = []
  let at = 0
  for (const [start, size, weight] of edges) {
    const s = Math.max(at, start)
    const e = Math.min(length, start + size)
    if (e <= s) continue
    if (s > at) spans.push([at, s, 1])
    spans.push([s, e, weight])
    at = e
  }
  if (at < length) spans.push([at, length, 1])
  const mass = spans.reduce((sum, [s, e, w]) => sum + (e - s) * w, 0)

  let span = 0
  let used = 0
  for (let i = 0; i < RINGS; i++) {
    const target = (mass * i) / (RINGS - 1)
    while (span < spans.length - 1 && used + (spans[span][1] - spans[span][0]) * spans[span][2] < target) {
      used += (spans[span][1] - spans[span][0]) * spans[span][2]
      span++
    }
    const s = Math.min(length, spans[span][0] + (target - used) / spans[span][2])
    const f = (s / total) * (shape.path.length - 1)
    const k = Math.min(shape.path.length - 2, Math.floor(f))
    const t = f - k
    const a = shape.path[k]
    const b = shape.path[k + 1]
    let body = cap(s)
    if (shape.gap && open > 0) {
      if (s > from && s < to) body = 0
      else body = Math.min(body, s <= from ? cap(from - s) : cap(s - to))
    }
    const d = length - s
    const head = headWidth(d)
    const width = d < HEAD.length * 0.6 ? head : Math.max(body, head)
    const o = i * STRIDE
    out[o] = lerp(a[0], b[0], t)
    out[o + 1] = lerp(a[1], b[1], t)
    out[o + 2] = lerp(a[2], b[2], t)
    out[o + 3] = width
    out[o + 4] = Math.min(width, RADIUS) * 0.82
  }
  return out
}

/* -------------------------------------------------------------- flat glyph */

/** Used by scripts/glyphs.ts, never in the browser: browsers round these sums differently.
 * The same line as flat SVG: strands sorted so crossings still read. */
export function glyph(name: ShapeName) {
  const shape = SHAPES[name]
  const { path, gap } = shape
  const total = lengthOf(shape)
  const last = path.length - 1
  const stop = last - Math.round(((HEAD.length * 0.7) / total) * last)
  const f = (n: number) => +(n * 50).toFixed(1)
  const strands: { d: string; z: number }[] = []
  const step = 5
  const size = 30
  for (let i = 0; i < stop; i += size) {
    const end = Math.min(stop, i + size)
    if (gap && i / last >= gap[0] - 0.01 && end / last <= gap[1] + 0.012) continue
    const pts: string[] = []
    let z = 0
    let n = 0
    for (let k = i; ; k = Math.min(end, k + step)) {
      pts.push(`${f(path[k][0])} ${f(-path[k][1])}`)
      z += path[k][2]
      n++
      if (k === end) break
    }
    strands.push({ d: `M${pts.join('L')}`, z: z / n })
  }
  const tip = path[last]
  const back = path[stop]
  const m = Math.hypot(tip[0] - back[0], tip[1] - back[1])
  const u = [(tip[0] - back[0]) / m, (tip[1] - back[1]) / m]
  const base = HEAD.length - HEAD.round
  const half = HEAD.half - HEAD.round
  const point = (along: number, side: number) =>
    `${f(tip[0] - u[0] * along - u[1] * side)} ${f(-(tip[1] - u[1] * along + u[0] * side))}`
  return {
    strands: strands.sort((a, b) => a.z - b.z).map((s) => s.d),
    head: `M${point(HEAD.round, 0)}L${point(base, half)}L${point(base, -half)}Z`,
    stroke: f(RADIUS * 2),
    headStroke: f(HEAD.round * 2),
  }
}
