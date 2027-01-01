import { Blocks, Bot, Cloud, CodeXml, Github, Linkedin, Mail, Zap } from 'lucide-react'
import { STATS } from '@/lib/stats'
import { OWNER } from '@/lib/data'
import { btnOutline, chip, homeSection, Reveal, SectionHeading } from '@/components/redesign/ui'

const STAT_ROWS = [
  { label: 'Public Repos', value: STATS.publicRepos },
  { label: 'Live Deployments', value: STATS.verifiedDeployments },
  { label: 'Years Coding', value: STATS.yearsCoding },
  { label: 'AI Projects', value: STATS.aiProjects },
]

const SKILLS = [
  { label: 'AI Engineering', Icon: Bot },
  { label: 'Prompt Engineering', Icon: Zap },
  { label: 'System Architecture', Icon: Blocks },
  { label: 'AWS ML', Icon: Cloud },
  { label: 'Full-Stack Dev', Icon: CodeXml },
]

export default function AboutSection() {
  return (
    <section id="about" className={homeSection}>
      <SectionHeading large kicker="Open to opportunities" title="About Me" />
      <Reveal className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <p className="max-w-[62ch] text-pretty text-lg leading-relaxed text-body">
            I am an AIML Engineer and Full-Stack Architect completing my Master of Computer Applications (AIML) at Sri Balaji University, Pune. As an AI Program Fellow at UNLOX® and Be10x AI Cohort Member, I build autonomous agents, computer vision projects and resilient full-stack platforms with failover architecture.
          </p>
          <ul aria-label="Skills" className="mt-8 flex flex-wrap gap-2">
            {SKILLS.map(({ label, Icon }) => (
              <li key={label} className={chip}>
                <Icon aria-hidden className="size-3.5 text-primary" /> {label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer" className={btnOutline}>
              <Linkedin aria-hidden className="size-4" /> LinkedIn
            </a>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className={btnOutline}>
              <Github aria-hidden className="size-4" /> GitHub
            </a>
            <a href={`mailto:${OWNER.email}`} className={btnOutline}>
              <Mail aria-hidden className="size-4" /> Email
            </a>
          </div>
        </div>

        <dl className="divide-y divide-border self-start border-y border-border">
          {STAT_ROWS.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-sm text-body">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tabular-nums tracking-tight text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
