import type { Item } from '@/lib/tech'

export function Brand({ icon, className }: { icon: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <use href={`/brands.svg#${icon}`} />
    </svg>
  )
}

export function TechList({ items }: { items: Item[] }) {
  return (
    <ul className="tech-list">
      {items.map(([name, icon]) => (
        <li key={name}>
          {icon && <Brand icon={icon} />}
          <bdi>{name}</bdi>
        </li>
      ))}
    </ul>
  )
}
