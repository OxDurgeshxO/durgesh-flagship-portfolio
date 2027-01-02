'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { Briefcase, Download, FolderGit2, Mail } from 'lucide-react'
import { focusRing } from '@/components/redesign/styles'
import { trackEvent } from '@/lib/analytics'

export function greeting(): string {
  const hour = new Date().getHours()
  const hello =
    hour >= 5 && hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : hour < 22 ? 'Good evening!' : 'Hi, night owl!'
  return `${hello} I'm Durgesh's robot guide. Where would you like to go?`
}

export const TIPS = [
  'Bank Churn Studio compares five models and explains every score it gives.',
  'RoleRadar matches a résumé against 16 tech roles and shows the skills that are missing.',
  'FitTrack is a fitness app demo with a tested library that counts reps from body landmarks.',
  'MarketMatch-AI groups 4,000 synthetic customers with K-Means and finds lookalikes for the best ones.',
  'Durgesh is studying for an MCA in AI/ML at Sri Balaji University, Pune (2025–2027).',
  'Certified in AWS Machine Learning Foundations, and an UNLOX AI Fellow.',
  'Press Ctrl+K (or ⌘K) to search the whole portfolio.',
  'You can drag me anywhere, or change how I move with the button under me.',
]

/** Section-aware lines, keyed by the home page section id. */
export const SECTION_TIPS: Record<string, string> = {
  hero: greeting(),
  about: 'Durgesh is an MCA (AI/ML) candidate focused on applied AI and deep learning.',
  experience: 'An AI fellowship, a web internship with a live 3D site, and an AI cohort.',
  projects: 'Start with the Bank Churn Studio: it predicts who may leave and shows why. Each project has a case study.',
  education: 'MCA in AI/ML (2025–2027) and a BCA with 8.9 CGPA, plus AWS and UNLOX certifications.',
  'github-projects': 'One more project here, and a link to all the code on GitHub.',
  contact: 'Ready to talk? Send a message here, or grab the résumé.',
}

export const chipButton = `inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/70 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary/60 hover:text-primary ${focusRing}`

const LINKS = [
  { href: '/#projects', label: 'See projects', Icon: FolderGit2 },
  { href: '/resume.pdf', label: 'Download résumé', Icon: Download, download: true },
  { href: '/#contact', label: 'Contact', Icon: Mail },
  { href: '/recruiter', label: 'Recruiter view', Icon: Briefcase },
]


/** Shared quick actions: real links, so they work from every route and with the keyboard. */
export function CompanionActions({ onPick, children }: { onPick?: (label: string) => void; children?: ReactNode }) {
  const pick = (label: string) => {
    trackEvent('cyberbot_interact', { action: 'quick_link', label })
    onPick?.(label)
  }
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Quick links">
      {LINKS.map(({ href, label, Icon, download }) => (
        <li key={href}>
          {download ? (
            <a href={href} download className={chipButton} onClick={() => pick(label)}>
              <Icon className="size-3.5" aria-hidden />
              {label}
            </a>
          ) : (
            <Link href={href} className={chipButton} onClick={() => pick(label)}>
              <Icon className="size-3.5" aria-hidden />
              {label}
            </Link>
          )}
        </li>
      ))}
      {children}
    </ul>
  )
}
