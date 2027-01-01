'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { btnGhost, eyebrow, PulseDot } from './styles'

/**
 * Transform-only scroll reveal. Opacity never drops below 1, so axe and the static
 * export (no JS) always see the content. framer-motion honours reduced motion via MotionConfig.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' }) {
  const Tag = as === 'section' ? motion.section : motion.div
  return (
    <Tag
      className={className}
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] as const },
})

/** Sub-page hero: back link + optional aside, eyebrow, title, lead. */
export function PageHeader({
  title,
  lead,
  kicker,
  aside,
  back = { href: '/', label: 'Back to Main Portfolio' },
  children,
}: {
  title: ReactNode
  lead?: ReactNode
  kicker?: ReactNode
  aside?: ReactNode
  back?: { href: string; label: string } | null
  children?: ReactNode
}) {
  return (
    <header className="pb-4 pt-4">
      {(back || aside) && (
        <motion.div {...rise(0)} className="mb-10 flex flex-wrap items-center justify-between gap-3">
          {back ? (
            <Link href={back.href} className={cn(btnGhost, 'group -ml-3')}>
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
              {back.label}
            </Link>
          ) : (
            <span />
          )}
          {aside}
        </motion.div>
      )}
      {kicker && (
        <motion.div {...rise(1)} className="mb-5">
          <span className={eyebrow}>
            <PulseDot />
            {kicker}
          </span>
        </motion.div>
      )}
      <motion.h1 {...rise(2)} className="max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-ink sm:text-5xl md:text-6xl">
        {title}
      </motion.h1>
      {lead && (
        <motion.p {...rise(3)} className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-body sm:text-lg">
          {lead}
        </motion.p>
      )}
      {children && (
        <motion.div {...rise(4)} className="mt-8">
          {children}
        </motion.div>
      )}
    </header>
  )
}

/** Section divider: a thin signal that draws itself once. */
export function SignalLine() {
  return (
    <svg aria-hidden viewBox="0 0 1200 24" preserveAspectRatio="none" className="mx-auto block h-6 w-full max-w-[83rem] px-4 text-border-strong sm:px-6">
      <motion.path
        d="M0 12 H470 C490 12 495 5 510 5 S530 20 548 20 568 2 586 2 606 22 624 22 642 6 658 6 680 12 700 12 H1200"
        fill="none"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
    </svg>
  )
}
