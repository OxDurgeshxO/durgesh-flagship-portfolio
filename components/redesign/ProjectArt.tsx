'use client'

import { useEffect, useRef } from 'react'
import { drawProjectArt } from '@/components/world/art'
import type { ArtKind } from '@/lib/case-studies'
import { cn } from '@/lib/utils'

/** The same small drawing that is on the project's 3D card. Decorative: the text next to it says what it shows. */
export default function ProjectArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const draw = () => {
      const g = ref.current?.getContext('2d')
      if (!g) return
      g.clearRect(0, 0, 1024, 460)
      drawProjectArt(g, kind, getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#5eead4')
    }
    draw()
    const themes = new MutationObserver(draw)
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => themes.disconnect()
  }, [kind])

  return <canvas ref={ref} width={1024} height={460} aria-hidden className={cn('h-auto w-full', className)} />
}
