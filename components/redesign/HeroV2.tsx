'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowRight, ArrowDown, Download, FileText, Github, Mail, Zap } from 'lucide-react'
import { OWNER } from '@/lib/data'
import { trackEvent } from '@/lib/analytics'
import { getSavedPerformanceMode, savePerformanceMode, type PerformanceMode } from '@/lib/performance'
import { HeroRaysFallback } from './HeroRays'

// Shader is client-only; the text above it is server-rendered for LCP and the static export.
const HeroRays = dynamic(() => import('./HeroRays'), { ssr: false, loading: () => <HeroRaysFallback /> })

const ROLES = [
  'Building useful AI products & intelligent interfaces',
  'Designing resilient full-stack architectures',
  'Engineering realtime voice & vision pipelines',
  'Training deep learning classification models',
]

// Transform-only entrance: content is never hidden (opacity stays 1), so axe and no-JS stay clean.
const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
})

const ghostLink =
  'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'

export default function HeroV2() {
  const reduce = useReducedMotion()
  const [perfMode, setPerfMode] = useState<PerformanceMode>('immersive')
  // Server has no motion preference: render the static role first, start typing after mount.
  const [typing, setTyping] = useState(false)
  useEffect(() => setTyping(!reduce), [reduce])

  useEffect(() => {
    setPerfMode(getSavedPerformanceMode())
    const onChange = (e: Event) => {
      const mode = (e as CustomEvent<PerformanceMode>).detail
      if (mode) setPerfMode(mode)
    }
    window.addEventListener('performance-mode-change', onChange)
    return () => window.removeEventListener('performance-mode-change', onChange)
  }, [])

  const lite = perfMode === 'low-bandwidth'
  const togglePerf = () => {
    const next: PerformanceMode = lite ? 'immersive' : 'low-bandwidth'
    setPerfMode(next)
    savePerformanceMode(next)
    trackEvent('theme_toggle', { action: 'toggle_perf_mode_hero', mode: next })
  }

  return (
    <section
      id="hero"
      data-surface="hero"
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)] px-6 pb-20 pt-28"
    >
      <div className="absolute inset-0 -z-10">
        {/* Balanced mode draws one still frame (speed 0 stops the shader's render loop). */}
        <HeroRays speed={reduce || perfMode === 'balanced' ? 0 : 0.6} lite={lite} light={perfMode === 'balanced'} />
      </div>
      {/* Fades the rays into the page and keeps body text contrast stable. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/80 to-transparent" />

      <div className="flex max-w-3xl flex-col items-center text-center">
        <motion.div {...rise(0)} className="mb-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-[var(--bg-primary)]/60 px-3.5 py-1 font-mono text-xs tracking-wider text-ink backdrop-blur-md">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            AI/ML Engineer · Production AI Systems
          </span>
          <button
            type="button"
            onClick={togglePerf}
            aria-pressed={lite}
            aria-label={lite ? 'Lite visuals on. Switch to full visuals' : 'Full visuals on. Switch to lite visuals'}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs tracking-wider text-body backdrop-blur-md transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Zap aria-hidden className={`size-3 ${lite ? 'text-muted-foreground' : 'text-primary'}`} />
            Visuals: {lite ? 'Lite' : 'Full'}
          </button>
        </motion.div>

        <motion.h1
          {...rise(1)}
          className="font-display text-5xl font-black leading-[1.02] tracking-tight text-balance sm:text-7xl"
        >
          <span className="gradient-text">{OWNER.name}</span>
        </motion.h1>

        <motion.p {...rise(2)} className="mt-5 flex min-h-[3rem] items-start justify-center sm:min-h-[1.75rem] font-mono text-base text-ink sm:text-lg">
          {!typing ? (
            ROLES[0]
          ) : (
            <TypeAnimation
              sequence={ROLES.flatMap((r) => [r, 2600])}
              repeat={Infinity}
              wrapper="span"
              aria-live="off"
            />
          )}
        </motion.p>

        <motion.p {...rise(3)} className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-body sm:text-lg">
          I design and ship AI applications, ML systems and fast, accessible web experiences, from
          TensorFlow models to realtime voice and vision agents.
        </motion.p>

        <motion.div {...rise(4)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            onClick={() => trackEvent('contact_click', { button: 'view_projects_hero' })}
            className="group inline-flex h-12 items-center gap-2 rounded-xl bg-[linear-gradient(110deg,var(--gradient-start),45%,var(--gradient-end),55%,var(--gradient-start))] bg-[length:200%_100%] px-6 font-semibold text-primary-foreground shadow-lg shadow-black/30 animate-background-shine motion-reduce:animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          >
            View Selected Work
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/resume.pdf"
            download="Durgesh_Dutt_Sinha_Resume.pdf"
            onClick={() => trackEvent('theme_toggle', { action: 'download_pdf_hero' })}
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-border-strong bg-[var(--bg-primary)]/60 px-5 font-semibold text-ink backdrop-blur-md transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Download aria-hidden className="size-4 text-primary" />
            Download Résumé
          </a>
        </motion.div>

        <motion.nav {...rise(5)} aria-label="More ways to reach me" className="mt-4 flex flex-wrap items-center justify-center gap-1">
          <Link href="/resume" onClick={() => trackEvent('theme_toggle', { action: 'view_resume_hero' })} className={ghostLink}>
            <FileText aria-hidden className="size-4" /> ATS HTML résumé
          </Link>
          <a href="#contact" onClick={() => trackEvent('contact_click', { button: 'contact_me_hero' })} className={ghostLink}>
            <Mail aria-hidden className="size-4" /> Contact
          </a>
          <a
            href={OWNER.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('github_click', { source: 'hero_cta' })}
            className={ghostLink}
          >
            <Github aria-hidden className="size-4" /> GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </motion.nav>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-2 text-muted-foreground transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <ArrowDown aria-hidden className="size-5 motion-safe:animate-bounce" />
      </a>
    </section>
  )
}
