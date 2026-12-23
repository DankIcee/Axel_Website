'use client'

import { ViewTransition, type ReactNode } from 'react'
import { usePath } from './lang'

/** The page you leave steps back and the next one rises over it. The movement is in globals.css. */
export function PageMotion({ children }: { children: ReactNode }) {
  return (
    <ViewTransition key={usePath()} enter="page-new" exit="page-old" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
