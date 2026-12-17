import { cn } from '@/lib/utils'

// Shared look for the redesigned sub-pages. Token colours only, so all data-theme themes follow.
export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]'

export const card =
  'glass rounded-2xl border border-border transition-[border-color,transform,box-shadow] duration-300 hover:border-primary/50'

export const cardLift = `${card} motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20`

export const eyebrow =
  'inline-flex items-center gap-2 rounded-full border border-primary/30 bg-[var(--bg-primary)]/60 px-3.5 py-1 font-mono text-xs tracking-wider text-ink backdrop-blur-md'

/** The gradient shine CTA from HeroV2. */
export const ctaShine = cn(
  'group inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/30',
  'bg-[linear-gradient(110deg,var(--gradient-start),45%,var(--gradient-end),55%,var(--gradient-start))] bg-[length:200%_100%]',
  'animate-background-shine motion-reduce:animate-none',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]',
)

export const btnOutline = cn(
  'inline-flex h-11 items-center gap-2 rounded-xl border border-border-strong bg-[var(--bg-primary)]/60 px-4 text-sm font-semibold text-ink backdrop-blur-md transition-colors hover:border-primary/60',
  focusRing,
)

export const btnGhost = cn(
  'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:text-ink',
  focusRing,
)

export const iconBtn = cn(
  'inline-flex size-8 items-center justify-center rounded-lg border border-border bg-muted text-body transition-colors hover:border-primary/50 hover:text-ink',
  focusRing,
)

/** Small stat / KPI tile. */
export const statCard = `${cardLift} p-5`
export const statLabel = 'font-mono text-xs uppercase tracking-wider text-muted-foreground'

/** Native form controls: text input and select. */
export const field = cn(
  'rounded-lg border border-border bg-[var(--bg-primary)]/70 text-sm text-ink placeholder:text-muted-foreground transition-colors hover:border-border-strong',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
)

/** Segmented / filter pill; pass the active state. */
export const pill = (active: boolean) =>
  cn(
    'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
    active ? 'bg-primary text-primary-foreground shadow-md shadow-black/20' : 'border border-border bg-muted text-body hover:border-primary/50 hover:text-ink',
    focusRing,
  )

export const chip ='inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/70 px-3 py-1 font-mono text-xs text-ink'

/** Pulsing dot used in eyebrow pills. */
export function PulseDot() {
  return (
    <span aria-hidden className="relative flex size-2">
      <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
      <span className="relative inline-flex size-2 rounded-full bg-primary" />
    </span>
  )
}

export function SectionHeading({ kicker, title, sub, id }: { kicker?: string; title: string; sub?: string; id?: string }) {
  return (
    <div className="mb-6">
      {kicker && <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">{kicker}</p>}
      <h2 id={id} className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
        {title}
      </h2>
      {sub && <p className="mt-1.5 text-sm text-muted-foreground">{sub}</p>}
    </div>
  )
}
