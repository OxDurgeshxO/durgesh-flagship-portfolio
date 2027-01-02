import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Shared look for every page: near-black surfaces, thin borders, one accent. Token colours only, so all themes follow.
export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]'

/** Flat panel. The thin light along its top edge turns to the accent on hover. */
export const card =
  'rounded-[14px] border border-border bg-card shadow-[inset_0_1px_0_rgb(var(--ink-rgb)/0.05)] transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[inset_0_1px_0_rgb(var(--primary-rgb)/0.5)]'

/** 1280px of content plus the page's side padding, so every block starts on the same line. */
export const pageWidth = 'mx-auto w-full max-w-[83rem] px-4 sm:px-6'

/** Width and spacing of one home page section. */
export const homeSection = `${pageWidth} py-14 md:py-28`

/** Small accent label above a title. */
export const eyebrow = 'inline-flex items-center gap-2 font-mono text-xs tracking-wider text-primary'

export const btnPrimary = cn(
  'group inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink hover:text-canvas',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]',
)

export const btnOutline = cn(
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-border-strong bg-canvas/70 px-4 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary',
  focusRing,
)

export const btnGhost = cn(
  'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:text-ink',
  focusRing,
)

export const iconBtn = cn(
  'inline-flex size-9 items-center justify-center rounded-lg border border-border text-body transition-colors hover:border-primary hover:text-primary',
  focusRing,
)

/** Small stat / KPI tile. */
export const statCard = `${card} p-5`
export const statLabel = 'font-mono text-xs uppercase tracking-wider text-muted-foreground'

/** Native form controls: text input and select. */
export const field = cn(
  'rounded-lg border border-border bg-canvas text-sm text-ink placeholder:text-muted-foreground transition-colors hover:border-border-strong',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
)

/** Segmented / filter pill; pass the active state. */
export const pill = (active: boolean) =>
  cn(
    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
    active ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-body hover:border-border-strong hover:text-ink',
    focusRing,
  )

export const chip = 'inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1 font-mono text-xs text-body'

/** Dot used in front of eyebrow labels. */
export function PulseDot() {
  return <span aria-hidden className="size-1.5 rounded-full bg-primary" />
}

export function SectionHeading({ kicker, title, sub, id, large = false }: { kicker?: ReactNode; title: string; sub?: string; id?: string; large?: boolean }) {
  return (
    <div className={large ? 'mb-10 md:mb-14' : 'mb-6'}>
      {kicker && <p className={cn(eyebrow, 'mb-3')}>{kicker}</p>}
      <h2 id={id} className={cn('font-display font-bold tracking-tight text-balance text-ink', large ? 'text-4xl leading-[1.05] md:text-6xl' : 'text-2xl md:text-3xl')}>
        {title}
      </h2>
      {sub && <p className={cn('text-pretty', large ? 'mt-4 max-w-2xl text-base leading-relaxed text-body' : 'mt-1.5 text-sm text-muted-foreground')}>{sub}</p>}
    </div>
  )
}
