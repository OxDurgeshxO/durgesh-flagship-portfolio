import { STATS } from '@/lib/stats';
import React from 'react'
import Link from 'next/link'
import { FolderGit2, Code2, Globe, Github, FileDown, Mail, ArrowUpRight } from 'lucide-react'
import { OWNER } from '@/lib/data'
import CountUp from '@/components/redesign/CountUp'

interface ProofItem {
  icon: typeof FolderGit2
  label: string
  value: React.ReactNode
  href?: string
  external?: boolean
}

const PROOF_ITEMS: ProofItem[] = [
  {
    icon: FolderGit2,
    label: 'Shipped Projects',
    value: <><CountUp to={STATS.aiProjects} /> AI &amp; OSS Projects</>,
    href: '#projects',
  },
  {
    icon: Code2,
    label: 'Main Technologies',
    value: 'Next.js · TS · Python',
  },
  {
    icon: Globe,
    label: 'Live Deployments',
    value: <><CountUp to={STATS.verifiedDeployments} /> Live Sites</>,
    href: '#featured-projects',
  },
  {
    icon: Github,
    label: 'GitHub Profile',
    value: '@OxDurgeshxO',
    href: OWNER.github,
    external: true,
  },
  {
    icon: FileDown,
    label: 'Resume Download',
    value: 'Verified ATS & PDF',
    href: '/resume.pdf',
    external: true,
  },
  {
    icon: Mail,
    label: 'Contact Method',
    value: 'Direct Email & Form',
    href: '#contact',
  },
]

const cell = 'group flex h-full flex-col gap-1.5 bg-canvas/90 p-4 sm:p-5'

export default function ProofStrip() {
  return (
    <section id="quick-facts" aria-label="Professional Proof & Quick Signals" className="mx-auto w-full max-w-[83rem] px-4 pb-8 sm:px-6">
      {/* One-pixel gaps over the border colour draw the dividing lines. */}
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
        {PROOF_ITEMS.map(({ icon: Icon, label, value, href, external }) => {
          const content = (
            <>
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <Icon aria-hidden className="size-3.5 shrink-0 text-primary" />
                <span>{label}</span>
              </span>
              <span className="flex items-center gap-1 text-sm font-semibold tracking-tight text-ink transition-colors group-hover:text-primary">
                <span>{value}</span>
                {href && <ArrowUpRight aria-hidden className="size-3 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />}
              </span>
            </>
          )
          const web = external && href?.startsWith('http')
          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target={web ? '_blank' : undefined}
                  rel={web ? 'noopener noreferrer' : undefined}
                  download={href.endsWith('.pdf') ? 'Durgesh_Dutt_Sinha_Resume.pdf' : undefined}
                  className={`${cell} outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary`}
                >
                  {content}
                </a>
              ) : (
                <div className={cell}>{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
