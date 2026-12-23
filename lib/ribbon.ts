import { RADIUS, RINGS, SHAPES, STRIDE, sampleRings, type ShapeName } from './shapes.ts'

/**
 * Draws the ribbon on one canvas that lives inside the active slot.
 *
 * Because the canvas is part of the page, the browser scrolls it by itself and
 * nothing is redrawn until the shape changes. When another slot takes over, the
 * canvas moves there and the distance is carried by springs that settle to zero,
 * so every change can be interrupted.
 */
export type Slot = {
  el: HTMLElement
  shape: ShapeName
  ground: string
  dark: boolean
  /** Smaller numbers lose when two slots are equally visible. */
  priority: number
}

const SIDES = 22
const TAU = Math.PI * 2
/** Shape units from the middle of the canvas to its edge: room for the turn towards the pointer. */
const REACH = 1.3
const SPAN = (REACH * 2) / 2.16

/** Each vertex knows its ring and angle; the tube is built here from a texture of rings. */
const VERT = `#version 300 es
precision highp float;
in vec3 a_at;
uniform highp sampler2D u_rings; uniform vec2 u_tilt;
out vec3 v_normal; out float v_shade; out vec2 v_local;
vec3 turn(vec3 p) {
  float cy = cos(u_tilt.x), sy = sin(u_tilt.x), cx = cos(u_tilt.y), sx = sin(u_tilt.y);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  return vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
}
void main() {
  int i = int(a_at.x);
  vec4 ring = texelFetch(u_rings, ivec2(i, 0), 0);
  vec4 more = texelFetch(u_rings, ivec2(i, 1), 0);
  vec4 prev = texelFetch(u_rings, ivec2(max(i - 1, 0), 0), 0);
  vec4 next = texelFetch(u_rings, ivec2(min(i + 1, ${RINGS - 1}), 0), 0);
  vec3 way = next.xyz - prev.xyz;
  float gap = max(length(way), 1e-6);
  vec3 t = way / gap;
  float flatness = length(t.xy);
  vec2 side = flatness > 0.001 ? vec2(-t.y, t.x) / flatness : vec2(0.0, 1.0);
  vec3 up = vec3(-t.z * side.y, t.z * side.x, t.x * side.y - t.y * side.x);
  float w = ring.w, h = more.x, c = a_at.y, s = a_at.z;
  vec3 pos = ring.xyz + vec3(side, 0.0) * c * w + up * s * h;
  float slope = clamp((next.w - prev.w) / gap, -6.0, 6.0);
  float nc = w > 1e-4 ? c * h / w : c;
  vec3 p = turn(pos);
  v_normal = turn(vec3(side, 0.0) * nc + up * s - t * slope * abs(c));
  v_shade = more.y;
  v_local = pos.xy;
  gl_Position = vec4(p.xy / (1.0 - p.z * 0.16) / ${REACH}, -p.z * 0.4, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
out vec4 o_color;
in vec3 v_normal; in float v_shade; in vec2 v_local;
uniform float u_dark;
void main() {
  vec3 n = normalize(v_normal);
  float along = clamp((v_local.x + v_local.y * 0.75) * 0.36 + 0.5, 0.0, 1.0);
  vec3 deep = mix(vec3(0.075, 0.165, 0.545), vec3(0.42, 0.50, 0.93), u_dark);
  vec3 high = mix(vec3(0.475, 0.290, 0.860), vec3(0.76, 0.69, 0.99), u_dark);
  vec3 base = mix(deep, high, smoothstep(0.02, 0.98, along));
  float key = dot(n, normalize(vec3(-0.42, 0.72, 0.62)));
  float light = 0.70 + 0.36 * smoothstep(-0.55, 1.0, key);
  float sheen = pow(max(dot(n, normalize(vec3(-0.25, 0.62, 0.78))), 0.0), 14.0);
  vec3 color = base * light + vec3(0.62, 0.66, 1.0) * sheen * 0.13;
  color += base * (1.0 - n.z) * (1.0 - n.z) * 0.10;
  color *= 1.0 - v_shade * 0.42;
  o_color = vec4(color, 1.0);
}`

const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** One step of a critically damped spring towards zero. */
const spring = (x: number, v: number, w: number, dt: number) => {
  const c = v + w * x
  const e = Math.exp(-w * dt)
  return [(x + c * dt) * e, (v - c * w * dt) * e]
}

export class Ribbon {
  private canvas = document.createElement('canvas')
  private gl: WebGL2RenderingContext
  private uniforms: Record<string, WebGLUniformLocation | null> = {}
  private slots = new Set<Slot>()
  private active: Slot | null = null
  private activeShape: ShapeName | null = null
  private targets = new Map<ShapeName, Float32Array>()
  private rings = new Float32Array(RINGS * STRIDE)
  private offset = new Float32Array(RINGS * STRIDE)
  private speed = new Float32Array(RINGS * STRIDE)
  private texels = new Float32Array(RINGS * 8)
  /** Where the canvas is relative to its slot (x, y, extra scale), and how fast that changes. */
  private place = [0, 0, 0]
  private placeSpeed = [0, 0, 0]
  /** Centre and size on screen when the last slot left the page. */
  private left = [0, 0, 1]
  private tilt = [0, 0]
  private tiltTo = [0, 0]
  private dark = 0
  private started = false
  private drawStart = -1
  private frame = 0
  private then = 0
  private size = 0
  private dirty = true
  private gone = false
  private cleanup: (() => void)[] = []
  private watch = new ResizeObserver(() => this.fit())

  constructor(
    private still: boolean,
    private onActive: (slot: Slot) => void,
  ) {
    this.canvas.className = 'ribbon-canvas'
    const gl = this.canvas.getContext('webgl2', { antialias: true })
    if (!gl) throw new Error('WebGL 2 unavailable')
    this.gl = gl
    this.build()

    const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void) => {
      window.addEventListener(type, fn, { passive: true })
      this.cleanup.push(() => window.removeEventListener(type, fn))
    }
    on('scroll', () => this.wake())
    if (!still && matchMedia('(pointer: fine)').matches) {
      on('pointermove', (e) => {
        this.tiltTo = [(e.clientX / innerWidth - 0.5) * 0.7, (e.clientY / innerHeight - 0.5) * 0.45]
        this.wake()
      })
    }
    const lost = (e: Event) => {
      e.preventDefault()
      this.gone = true
      delete document.documentElement.dataset.ribbon
    }
    this.canvas.addEventListener('webglcontextlost', lost)
    this.cleanup.push(() => this.canvas.removeEventListener('webglcontextlost', lost))
  }

  private build() {
    const gl = this.gl
    const program = gl.createProgram()!
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link')
    gl.useProgram(program)
    for (const name of ['u_tilt', 'u_dark']) this.uniforms[name] = gl.getUniformLocation(program, name)

    const at = new Float32Array(RINGS * SIDES * 3)
    const index = new Uint16Array((RINGS - 1) * SIDES * 6)
    let n = 0
    for (let i = 0; i < RINGS; i++)
      for (let k = 0; k < SIDES; k++) {
        const a = i * SIDES + k
        at.set([i, Math.cos((k / SIDES) * TAU), Math.sin((k / SIDES) * TAU)], a * 3)
        if (i === RINGS - 1) continue
        const b = i * SIDES + ((k + 1) % SIDES)
        index.set([a, b, a + SIDES, b, b + SIDES, a + SIDES], n)
        n += 6
      }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, at, gl.STATIC_DRAW)
    const where = gl.getAttribLocation(program, 'a_at')
    gl.enableVertexAttribArray(where)
    gl.vertexAttribPointer(where, 3, gl.FLOAT, false, 0, 0)

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, RINGS, 2)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0, 0, 0, 0)
  }

  /** Sizes the canvas to its slot, never to the window. */
  private fit() {
    const el = this.active?.el
    const size = el ? Math.round(Math.min(el.offsetWidth, el.offsetHeight) * SPAN) : 0
    if (!size || size === this.size) return
    this.size = size
    this.canvas.style.width = this.canvas.style.height = `${size}px`
    this.canvas.style.margin = `${-size / 2}px`
    const pixels = Math.min(1400, Math.round(size * Math.min(2, devicePixelRatio || 1)))
    this.canvas.width = this.canvas.height = pixels
    this.gl.viewport(0, 0, pixels, pixels)
    this.dirty = true
    this.wake()
  }

  private target(shape: ShapeName) {
    let t = this.targets.get(shape)
    if (!t) this.targets.set(shape, (t = sampleRings(SHAPES[shape])))
    return t
  }

  add(slot: Slot) {
    this.slots.add(slot)
    this.wake()
    return () => {
      this.slots.delete(slot)
      if (this.active === slot) {
        this.left = this.where(slot)
        this.active = null
      }
      this.wake()
    }
  }

  wake() {
    if (!this.frame && !this.gone) this.frame = requestAnimationFrame(this.tick)
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    this.gone = true
    this.watch.disconnect()
    this.cleanup.forEach((fn) => fn())
    this.canvas.remove()
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }

  /** The visible slot closest to the middle of the window. */
  private pick() {
    let best: Slot | null = null
    let score = -Infinity
    const h = innerHeight
    for (const slot of this.slots) {
      const r = slot.el.getBoundingClientRect()
      if (!r.width || r.bottom < 0 || r.top > h) continue
      const s = slot.priority * 0.01 - Math.abs((r.top + r.bottom) / 2 - h / 2) / h
      if (s > score) [best, score] = [slot, s]
    }
    return best
  }

  /** Centre and size of the canvas on screen while it belongs to this slot. */
  private where(slot: Slot) {
    const r = slot.el.getBoundingClientRect()
    return [r.left + r.width / 2 + this.place[0], r.top + r.height / 2 + this.place[1], this.size * (1 + this.place[2])]
  }

  private take(next: Slot, now: number) {
    const target = this.target(next.shape)
    const from = this.active ? this.where(this.active) : this.left
    if (next !== this.active) {
      this.active = next
      next.el.append(this.canvas)
      this.watch.disconnect()
      this.watch.observe(next.el)
      this.fit()
      const r = next.el.getBoundingClientRect()
      this.place = [from[0] - r.left - r.width / 2, from[1] - r.top - r.height / 2, from[2] / this.size - 1]
    }
    if (!this.started || this.still) {
      this.rings.set(target)
      this.offset.fill(0)
      this.speed.fill(0)
      this.place = [0, 0, 0]
      if (!this.still) this.drawStart = now + 120
    } else {
      for (let i = 0; i < target.length; i++) this.offset[i] = this.rings[i] - target[i]
      this.drawStart = -1
    }
    this.started = true
    this.activeShape = next.shape
    this.dirty = true
    this.onActive(next)
  }

  private tick = (now: number) => {
    this.frame = 0
    const dt = Math.min(0.04, (now - (this.then || now - 16)) / 1000)
    this.then = now

    const next = this.pick()
    if (!next) {
      this.then = 0
      return
    }
    if (next !== this.active || next.shape !== this.activeShape) this.take(next, now)

    let moving = false
    const far = [0.05, 0.05, 0.0004]
    for (let i = 0; i < 3; i++) {
      ;[this.place[i], this.placeSpeed[i]] = spring(this.place[i], this.placeSpeed[i], 6.2, dt)
      if (Math.abs(this.place[i]) > far[i]) moving = true
      else this.place[i] = this.placeSpeed[i] = 0
    }
    const [x, y, grow] = this.place
    this.canvas.style.transform = x || y || grow ? `translate(${x}px, ${y}px) scale(${1 + grow})` : ''

    const reshaped = this.reshape(next, now, dt)
    let turned = false
    const ease = 1 - Math.exp(-dt * 5)
    for (let i = 0; i < 2; i++) {
      const d = this.tiltTo[i] - this.tilt[i]
      if (Math.abs(d) < 0.0008) continue
      this.tilt[i] += d * ease
      turned = true
    }
    const tone = (next.dark ? 1 : 0) - this.dark
    if (tone) {
      this.dark = this.still || Math.abs(tone) < 0.004 ? +next.dark : this.dark + tone * ease
      turned = true
    }

    if (this.dirty) this.upload()
    if (this.dirty || turned) this.draw()
    this.dirty = false
    if (moving || reshaped || turned) this.wake()
    else this.then = 0
  }

  /** Moves the rings towards the slot's shape. True while they are still travelling. */
  private reshape(slot: Slot, now: number, dt: number) {
    const target = this.target(slot.shape)
    if (this.drawStart >= 0) {
      const t = Math.max(0, Math.min(1, (now - this.drawStart) / 2100))
      const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
      sampleRings(SHAPES[slot.shape], 0.04 + 0.96 * eased, this.rings)
      if (t === 1) this.drawStart = -1
      return (this.dirty = true)
    }
    const { offset, speed, rings } = this
    let most = 0
    for (let r = 0; r < RINGS; r++) {
      // The arrow leads and the tail follows it round.
      const w = 4.6 + (r / RINGS) * 3.6
      const e = Math.exp(-w * dt)
      for (let i = r * STRIDE; i < (r + 1) * STRIDE; i++) {
        const c = speed[i] + w * offset[i]
        offset[i] = (offset[i] + c * dt) * e
        speed[i] = (speed[i] - c * w * dt) * e
        rings[i] = target[i] + offset[i]
        most = Math.max(most, Math.abs(offset[i]))
      }
    }
    if (!most) return false
    this.dirty = true
    if (most > 0.0006) return true
    offset.fill(0)
    speed.fill(0)
    rings.set(target)
    return false
  }

  private upload() {
    const { rings, texels, gl } = this
    // Strands passing underneath pick up a soft shadow, as in the logo.
    const step = 4
    const shade = RINGS * 4 + 1
    for (let i = 0; i < RINGS; i += step) {
      const [x, y, z] = [rings[i * STRIDE], rings[i * STRIDE + 1], rings[i * STRIDE + 2]]
      let dark = 0
      for (let j = 0; j < RINGS; j += step) {
        const o = j * STRIDE
        const above = rings[o + 2] - z
        const w = rings[o + 3]
        if (above < 0.05 || w < 0.03) continue
        const edge = w + RADIUS * 2.2
        const dx = rings[o] - x
        const dy = rings[o + 1] - y
        const d2 = dx * dx + dy * dy
        if (d2 < edge * edge) dark = Math.max(dark, smooth(edge, w * 0.7, Math.sqrt(d2)) * smooth(0.05, 0.11, above))
      }
      texels[shade + i * 4] = dark
    }
    for (let i = 0; i < RINGS; i++) {
      const a = i - (i % step)
      const b = Math.min(RINGS - step, a + step)
      if (i !== a) texels[shade + i * 4] = texels[shade + a * 4] + ((texels[shade + b * 4] - texels[shade + a * 4]) * (i - a)) / step
      for (let k = 0; k < 4; k++) texels[i * 4 + k] = rings[i * STRIDE + k]
      texels[(RINGS + i) * 4] = rings[i * STRIDE + 4]
    }
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, RINGS, 2, gl.RGBA, gl.FLOAT, texels)
  }

  private draw() {
    const { gl, uniforms: u } = this
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform2f(u.u_tilt, this.tilt[0] - 0.1, this.tilt[1] + 0.06)
    gl.uniform1f(u.u_dark, this.dark)
    gl.drawElements(gl.TRIANGLES, (RINGS - 1) * SIDES * 6, gl.UNSIGNED_SHORT, 0)
  }
}
