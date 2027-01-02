'use client'

import { useEffect, useRef } from 'react'
import { CASE_STUDIES, FLAGSHIP_ORDER } from '@/lib/case-studies'
import { OWNER } from '@/lib/data'
import { getSavedPerformanceMode } from '@/lib/performance'
import { ACTIVE_EVENT, PLAY_EVENT, RUNNING_EVENT, hasChosenPlay, wantsMotion } from '@/lib/world-motion'

const [FIRST_NAME, ...REST] = OWNER.name.split(' ')
const HEADLINE = [FIRST_NAME, REST.join(' ')]
const PROJECTS = FLAGSHIP_ORDER.map((slug) => CASE_STUDIES[slug].card)

const send = (name: string, detail: unknown) => window.dispatchEvent(new CustomEvent(name, { detail }))
const idle = () => new Promise<void>((done) => ('requestIdleCallback' in window ? requestIdleCallback(() => done(), { timeout: 1500 }) : setTimeout(done, 300)))

/**
 * <html data-world="open"> gives the name scene and the project tour their scroll space, "on" means the canvas is
 * visible. Changing that space moves everything below it, so keep what the visitor is reading where it is.
 */
function setLayout(state: 'open' | 'on' | null) {
  const root = document.documentElement
  if ((root.dataset.world ?? null) === state) return
  const top = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().top ?? Infinity
  const middle = innerHeight / 2
  const inTour = !state && top('#project-tour') <= middle && top('#featured-projects') > middle
  const keep = inTour || top('#featured-projects') <= middle ? '#featured-projects' : scrollY > innerHeight * 0.3 ? '#quick-facts' : null
  const before = inTour ? 0 : keep && top(keep)
  root.style.overflowAnchor = 'none'
  if (state) root.dataset.world = state
  else delete root.dataset.world
  if (keep && before !== null) scrollBy({ top: top(keep) - before, behavior: 'instant' })
  root.style.overflowAnchor = ''
}

/** The fixed 3D canvas behind the home page. Everything it shows is also on the page as normal HTML. */
export default function WorldStage() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    let run = 0
    let destroy = () => {}
    let gaveUp = false
    let shown = ''

    const close = () => {
      run++
      destroy()
      destroy = () => {}
      host.current?.replaceChildren()
      send(RUNNING_EVENT, false)
      send(ACTIVE_EVENT, -1)
    }

    const open = async () => {
      const mode = getSavedPerformanceMode()
      const play = !gaveUp && mode !== 'low-bandwidth' && wantsMotion()
      const wanted = play ? `${mode} ${root.dataset.theme} ${root.classList.contains('a11y-high-contrast')}` : ''
      if (wanted === shown) return
      shown = wanted
      close()
      const id = run
      if (!play) return setLayout(null)

      await idle()
      if (id !== run) return
      const { mountWorld, pickTier } = await import('./mount')
      if (id !== run) return
      const tier = pickTier(mode, hasChosenPlay())
      if (!tier || !host.current) { shown = ''; return setLayout(null) }

      const colours = getComputedStyle(root)
      const fonts = getComputedStyle(document.body)
      const displayFont = fonts.getPropertyValue('--font-display') || 'sans-serif'
      const monoFont = fonts.getPropertyValue('--font-mono') || 'monospace'
      // A font that fails to load only changes the lettering on the cards.
      await Promise.allSettled([document.fonts.load(`700 100px ${displayFont}`), document.fonts.load(`600 74px ${displayFont}`), document.fonts.load(`500 30px ${monoFont}`)])
      if (id !== run || !host.current) return

      const canvas = document.createElement('canvas')
      canvas.className = 'size-full opacity-0 transition-opacity duration-700'
      host.current.replaceChildren(canvas)
      setLayout('open')
      destroy = mountWorld({
        canvas, tier, displayFont, monoFont, headline: HEADLINE, projects: PROJECTS,
        palette: {
          bg: colours.getPropertyValue('--bg-primary').trim() || '#08090c',
          accent: colours.getPropertyValue('--primary').trim() || '#5eead4',
          ink: colours.getPropertyValue('--ink').trim() || '#f2f5f7',
        },
        onReady: () => { canvas.classList.replace('opacity-0', 'opacity-100'); setLayout('on') },
        onRunning: (running) => send(RUNNING_EVENT, running),
        onActive: (index) => send(ACTIVE_EVENT, index),
        onGiveUp: () => { gaveUp = true; void open() },
      })
    }

    void open()
    const sync = () => void open()
    const watcher = new MutationObserver(sync)
    watcher.observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    // Pressing play or changing the visuals setting is a fresh try.
    const retry = () => { gaveUp = false; sync() }
    addEventListener('performance-mode-change', retry)
    addEventListener(PLAY_EVENT, retry)
    return () => {
      watcher.disconnect()
      removeEventListener('performance-mode-change', retry)
      removeEventListener(PLAY_EVENT, retry)
      close()
      delete root.dataset.world
    }
  }, [])

  return <div ref={host} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh] print:hidden" />
}
