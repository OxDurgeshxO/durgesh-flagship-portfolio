'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowRight, ArrowDown, Download, FileText, Github, Mail, Pause, Play, Zap } from 'lucide-react'
import { OWNER } from '@/lib/data'
import { trackEvent } from '@/lib/analytics'
import { getSavedPerformanceMode, savePerformanceMode, type PerformanceMode } from '@/lib/performance'
import { PLAY_EVENT, choosePlay, hasChosenStop, siteWantsStill, systemWantsStill } from '@/lib/world-motion'
import WorldStill from '@/components/world/WorldStill'
import { btnOutline, btnPrimary, focusRing } from './styles'

// Each line is a result a visitor can check on the page below.
const ROLES = [
  'Churn model that explains every score: 0.870 ROC-AUC',
  'Voice assistant that runs in your browser',
  'Résumé checker for 16 tech roles',
  'Image classifier: 89.3% test accuracy',
]

// Transform-only entrance: content is never hidden (opacity stays 1), so axe and no-JS stay clean.
const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
})

const quietLink = `inline-flex items-center gap-1.5 rounded py-2 text-sm font-medium text-body transition-colors hover:text-primary ${focusRing}`
const switchButton = `inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-3 py-1 font-mono text-xs tracking-wider text-body transition-colors hover:text-ink ${focusRing}`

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

  // Visitors whose computer asks for less motion get a stop button, but only once there is a scene to stop.
  const [play, setPlay] = useState<'hidden' | 'still' | 'playing'>('hidden')
  useEffect(() => {
    const sync = () => setPlay((was) => {
      if (!systemWantsStill() || siteWantsStill()) return 'hidden'
      if (hasChosenStop()) return 'still'
      return document.documentElement.dataset.world || was !== 'hidden' ? 'playing' : 'hidden'
    })
    sync()
    const settings = new MutationObserver(sync)
    settings.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-world'] })
    window.addEventListener(PLAY_EVENT, sync)
    return () => {
      settings.disconnect()
      window.removeEventListener(PLAY_EVENT, sync)
    }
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
      data-world-view
      data-world-stops="top:0"
      className="relative isolate z-10 flex min-h-[100svh] w-full flex-col justify-end overflow-hidden px-4 pb-24 pt-28 sm:px-6"
    >
      <WorldStill scene="signal" eager />
      {/* Keeps the text readable over the brightest part of the scene. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(var(--canvas-rgb)/0.92),rgb(var(--canvas-rgb)/0.55)_45%,transparent_75%)] md:bg-[radial-gradient(ellipse_75%_95%_at_0%_100%,rgb(var(--canvas-rgb)/0.94)_35%,transparent)]" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-xl">
          <motion.div {...rise(0)} className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-xs tracking-wider text-primary">Open to AI/ML internships · Pune or remote</span>
            <button
              type="button"
              onClick={togglePerf}
              aria-pressed={lite}
              aria-label={lite ? 'Lite visuals on. Switch to full visuals' : 'Full visuals on. Switch to lite visuals'}
              className={switchButton}
            >
              <Zap aria-hidden className={`size-3 ${lite ? 'text-muted-foreground' : 'text-primary'}`} />
              Visuals: {lite ? 'Lite' : 'Full'}
            </button>
            {play !== 'hidden' && !lite && (
              <button type="button" onClick={() => choosePlay(play === 'still')} className={switchButton}>
                {play === 'still' ? <Play aria-hidden className="size-3 text-primary" /> : <Pause aria-hidden className="size-3 text-primary" />}
                {play === 'still' ? 'Play 3D scene' : 'Stop 3D scene'}
              </button>
            )}
          </motion.div>

          <motion.h1 {...rise(1)} className="font-display text-[clamp(2.375rem,5.2vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-balance text-ink">
            {OWNER.name}
          </motion.h1>

          <motion.p {...rise(2)} className="mt-4 min-h-[3rem] font-mono text-sm text-ink sm:min-h-[1.5rem] sm:text-base">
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

          <motion.p {...rise(3)} className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-body">
            MCA (AI &amp; Machine Learning) student in Pune, graduating in 2027. I train and test machine learning
            models, then ship them as apps people can open, with Python, FastAPI, Streamlit and React.
          </motion.p>

          <motion.div {...rise(4)} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" onClick={() => trackEvent('contact_click', { button: 'view_projects_hero' })} className={`${btnPrimary} h-12`}>
              View Selected Work
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="/resume.pdf"
              download="Durgesh_Dutt_Sinha_Resume.pdf"
              onClick={() => trackEvent('theme_toggle', { action: 'download_pdf_hero' })}
              className={`${btnOutline} h-12`}
            >
              <Download aria-hidden className="size-4" />
              Download Résumé
            </a>
          </motion.div>

          <motion.nav {...rise(5)} aria-label="More ways to reach me" className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link href="/resume" onClick={() => trackEvent('theme_toggle', { action: 'view_resume_hero' })} className={quietLink}>
              <FileText aria-hidden className="size-4" /> Read résumé online
            </Link>
            <a href="#contact" onClick={() => trackEvent('contact_click', { button: 'contact_me_hero' })} className={quietLink}>
              <Mail aria-hidden className="size-4" /> Contact
            </a>
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', { source: 'hero_cta' })}
              className={quietLink}
            >
              <Github aria-hidden className="size-4" /> GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.nav>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-2 text-muted-foreground transition-colors hover:text-ink ${focusRing}`}
      >
        <ArrowDown aria-hidden className="size-5" />
      </a>
    </section>
  )
}
