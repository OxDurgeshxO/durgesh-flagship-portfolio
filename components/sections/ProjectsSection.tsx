import { ExternalLink, GitFork, Github, Star } from 'lucide-react'
import { GitHubRepo, FALLBACK_TOP_5_REPOS } from '@/lib/github'
import { btnOutline, card, homeSection, SectionHeading } from '@/components/redesign/ui'

interface Props {
  repos: GitHubRepo[]
}

const small = 'h-9 px-3 text-xs'

export default function ProjectsSection({ repos }: Props) {
  // Ensure exactly top 5 are displayed
  const display = (repos && repos.length > 0 ? repos : FALLBACK_TOP_5_REPOS).slice(0, 5)

  return (
    <section id="github-projects" className={homeSection}>
      <SectionHeading
        large
        kicker="Curated GitHub Showcase"
        title="Featured GitHub Repositories"
        sub="Curated engineering selection from public GitHub repositories demonstrating production architectures, distributed systems, and real-world ML pipelines."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {display.map((repo, i) => (
          <article key={repo.name} className={`${card} flex flex-col p-6 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <p className="font-mono text-xs text-primary">{repo.category || 'Featured'}</p>
            <h3 className="mt-2 break-words font-display text-xl font-bold tracking-tight text-ink">{repo.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-body">{repo.description}</p>
            {repo.highlights && repo.highlights.length > 0 && (
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{repo.highlights.join(' · ')}</p>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
              <p className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                <span className="text-ink">{repo.language || 'Production'}</span>
                <span className="inline-flex items-center gap-1"><Star aria-hidden className="size-3.5" /><span className="sr-only">Stars: </span>{repo.stargazers_count}</span>
                <span className="inline-flex items-center gap-1"><GitFork aria-hidden className="size-3.5" /><span className="sr-only">Forks: </span>{repo.forks_count}</span>
              </p>
              <div className="flex items-center gap-2">
                {repo.live_url && (
                  <a href={repo.live_url} target="_blank" rel="noopener noreferrer" className={`${btnOutline} ${small}`}>
                    <ExternalLink aria-hidden className="size-3.5" /> Live Demo
                  </a>
                )}
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className={`${btnOutline} ${small}`}>
                  <Github aria-hidden className="size-3.5" /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <a href="https://github.com/OxDurgeshxO?tab=repositories" target="_blank" rel="noopener noreferrer" className={`${btnOutline} mt-8`}>
        <Github aria-hidden className="size-4" /> View All Repositories on GitHub
      </a>
    </section>
  )
}
