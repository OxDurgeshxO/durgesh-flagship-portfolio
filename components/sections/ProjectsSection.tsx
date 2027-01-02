import Link from 'next/link'
import { BookOpen, ExternalLink, Github } from 'lucide-react'
import { CASE_STUDIES, FLAGSHIP_ORDER, PROJECTS } from '@/lib/case-studies'
import { OWNER } from '@/lib/data'
import { btnOutline, pageWidth } from '@/components/redesign/ui'

const featured: readonly string[] = FLAGSHIP_ORDER
const MORE = PROJECTS.filter((p) => !featured.includes(p.slug))

/** Short list of the projects that have a page but no large card above, and the way to everything else. */
export default function ProjectsSection() {
  return (
    <section id="github-projects" aria-labelledby="more-projects" className={`${pageWidth} pb-20 md:pb-28`}>
      <h2 id="more-projects" className="font-display text-2xl font-bold tracking-tight text-ink">More projects</h2>
      <ul className="mt-5 divide-y divide-border border-y border-border">
        {MORE.map(({ slug, demoUrl }) => {
          const { title, fact } = CASE_STUDIES[slug].card
          return (
            <li key={slug} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
              <p>
                <span className="font-semibold text-ink">{title}</span>
                <span className="mt-0.5 block text-sm text-body">{fact}</span>
              </p>
              <span className="flex gap-2">
                <Link href={`/work/${slug}`} className={btnOutline} aria-label={`${title}: case study`}>
                  <BookOpen aria-hidden className="size-4" /> Case study
                </Link>
                {demoUrl && (
                  <a href={demoUrl} target="_blank" rel="noopener noreferrer" className={btnOutline} aria-label={`${title}: live demo (opens in a new tab)`}>
                    <ExternalLink aria-hidden className="size-4" /> Demo
                  </a>
                )}
              </span>
            </li>
          )
        })}
      </ul>
      <a href={`${OWNER.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className={`${btnOutline} mt-6`}>
        <Github aria-hidden className="size-4" /> All code on GitHub
      </a>
    </section>
  )
}
