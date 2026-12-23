// Draws every ribbon shape as a flat icon. Run `npm run glyphs` after changing lib/shapes.ts.
import { writeFileSync } from 'node:fs'
import { SHAPES, glyph, type ShapeName } from '../lib/shapes.ts'

const symbols = (Object.keys(SHAPES) as ShapeName[]).map((name) => {
  const g = glyph(name)
  const lines = g.strands.map((d) => `<path d="${d}" stroke-width="${g.stroke}" fill="none"/>`).join('')
  return `<symbol id="${name}" viewBox="-56 -56 112 112"><g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${lines}<path d="${g.head}" fill="currentColor" stroke-width="${g.headStroke}"/></g></symbol>`
})
writeFileSync(new URL('../public/glyphs.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>\n`)
