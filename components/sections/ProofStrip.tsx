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
    value: <><CountUp to={STATS.aiProjects} />+ AI &amp; OSS Projects</>,
    href: '#projects',
  },
  {
    icon: Code2,
    label: 'Main Technologies',
    value: 'Next.js · TS · PyTorch',
  },
  {
    icon: Globe,
    label: 'Live Deployments',
    value: <><CountUp to={STATS.verifiedDeployments} /> Verified Production</>,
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

export default function ProofStrip() {
  return (
    <section aria-label="Professional Proof & Quick Signals" className="relative z-20 -mt-8 sm:-mt-12 px-4 sm:px-6 max-w-7xl mx-auto mb-16">
      <div className="glass rounded-2xl border border-border p-4 sm:p-6 shadow-2xl shadow-black/40 backdrop-blur-xl bg-[var(--bg-primary)]/85">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {PROOF_ITEMS.map((item, idx) => {
            const Icon = item.icon
            const content = (
              <div className="flex flex-col gap-1.5 pt-3 sm:pt-0 sm:px-3 first:px-0">
                <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono tracking-wider uppercase">
                  <Icon className="size-3.5 text-primary shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
                <div className="text-ink text-xs sm:text-sm font-semibold tracking-tight flex items-center gap-1 group-hover:text-primary transition-colors">
                  <span>{item.value}</span>
                  {item.href && (
                    <ArrowUpRight className="size-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  )}
                </div>
              </div>
            )

            if (!item.href) {
              return <div key={idx}>{content}</div>
            }

            if (item.external) {
              return (
                <a
                  key={idx}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  download={item.href.endsWith('.pdf') ? 'Durgesh_Dutt_Sinha_Resume.pdf' : undefined}
                  className="group block rounded-lg transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary rounded-lg outline-none"
                >
                  {content}
                </a>
              )
            }

            return (
              <a
                key={idx}
                href={item.href}
                className="group block rounded-lg transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary rounded-lg outline-none"
              >
                {content}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}