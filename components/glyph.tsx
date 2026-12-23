import type { ShapeName } from '@/lib/shapes'

/** Flat version of a ribbon shape, from the sprite that `npm run glyphs` draws. */
export function Glyph({ name, className }: { name: ShapeName; className?: string }) {
  return (
    <svg viewBox="0 0 112 112" className={className} aria-hidden="true">
      <use href={`/glyphs.svg#${name}`} />
    </svg>
  )
}
