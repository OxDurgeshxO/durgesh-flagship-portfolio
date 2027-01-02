'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BookOpen, ExternalLink, Github } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { CASE_STUDIES, FLAGSHIP_ORDER } from '@/lib/case-studies'
import { ACTIVE_EVENT } from '@/lib/world-motion'
import { btnOutline, btnPrimary, focusRing } from './styles'

/** Real links next to the 3D cards. Only laid out while the 3D scene is open; the full list below always is. */
export default function ProjectTour() {
  const [active, setActive] = useState(-1)
  useEffect(() => {
    const onActive = (e: Event) => setActive((e as CustomEvent<number>).detail)
    window.addEventListener(ACTIVE_EVENT, onActive)
    return () => window.removeEventListener(ACTIVE_EVENT, onActive)
  }, [])

  return (
    <section id="project-tour" aria-labelledby="project-tour-title" data-world-view className="relative hidden world:block">
      <h2 id="project-tour-title" className="sr-only">Project tour</h2>

      <nav aria-label="Project tour" className="pointer-events-none sticky top-0 z-10 h-0">
        <div className="absolute right-4 top-24 flex flex-col items-end gap-2 sm:right-6 md:top-[38svh]">
          <ol className="hidden flex-col items-end rounded-[14px] border border-border bg-canvas/85 px-3 py-2 md:flex">
            {FLAGSHIP_ORDER.map((slug, i) => (
              <li key={slug}>
                <a
                  href={`#tour-${slug}`}
                  aria-current={active === i ? 'step' : undefined}
                  className={`group pointer-events-auto flex items-center gap-3 rounded py-1.5 pl-2 font-mono text-xs transition-colors ${active === i ? 'text-ink' : 'text-muted-foreground hover:text-ink'} ${focusRing}`}
                >
                  {CASE_STUDIES[slug].card.title}
                  <span aria-hidden className={`h-px transition-[width,background-color] duration-300 ${active === i ? 'w-8 bg-primary' : 'w-4 bg-border-strong'}`} />
                </a>
              </li>
            ))}
          </ol>
          <a href="#featured-projects" className={`pointer-events-auto rounded-full border border-border bg-canvas/90 px-3 py-1.5 font-mono text-xs text-body transition-colors hover:text-ink ${focusRing}`}>
            Skip tour
          </a>
        </div>
      </nav>

      {FLAGSHIP_ORDER.map((slug, i) => {
        const c = CASE_STUDIES[slug]
        const id = `tour-${slug}`
        return (
          <article
            key={slug}
            id={id}
            aria-labelledby={`${id}-title`}
            data-world-stops={`top:${(0.38 + i * 0.1).toFixed(2)}`}
            className="flex min-h-[90svh] items-end px-4 pb-24 last:min-h-[100svh] sm:px-6 sm:pb-8 xl:pb-[14vh]"
          >
            <div className="mx-auto w-full max-w-7xl">
              <div className="max-w-[420px] rounded-[14px] border border-border bg-canvas/90 p-5 sm:p-6">
                <h3 id={`${id}-title`} className="font-display text-2xl font-bold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{c.tagline}</p>
                <p className="mt-3 font-mono text-xs text-muted-foreground">
                  {c.metrics[0].label}: <span className="text-primary">{c.metrics[0].value}</span>
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.demoUrl && (
                    <a href={c.demoUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('project_view', { project_id: slug, url: c.demoUrl! })} className={btnPrimary}>
                      <ExternalLink aria-hidden className="size-4" /> Live Demo<span className="sr-only"> of {c.title} (opens in a new tab)</span>
                    </a>
                  )}
                  <a href={c.githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('github_click', { project_id: slug, url: c.githubUrl })} className={btnOutline}>
                    <Github aria-hidden className="size-4" /> Source Code<span className="sr-only"> of {c.title} (opens in a new tab)</span>
                  </a>
                  <Link href={`/work/${slug}`} className={btnOutline}>
                    <BookOpen aria-hidden className="size-4" /> Architecture<span className="sr-only"> deep dive of {c.title}</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
