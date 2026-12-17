import React from 'react';
import { Metadata } from 'next';
import { GitBranch } from 'lucide-react';
import { ChangelogTimeline } from '@/components/changelog/ChangelogTimeline';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { PageHeader, Reveal, statCard, statLabel } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'Engineering Changelog | Durgesh Dutt Sinha (Portfolio Architecture)',
  alternates: {
    canonical: '/changelog',
  },
  description:
    'Complete public engineering changelog detailing architectural decisions, performance refactors, AI Lab implementations, and quantified technical outcomes.',
  openGraph: {
    title: 'Engineering Changelog | Durgesh Dutt Sinha',
    description:
      'Detailed version history documenting problem-implementation-result breakdowns across all major platform iterations.',
  },
};

const STATS = [
  { value: '5 Releases', label: 'Semantic Versioning', tone: 'text-ink' },
  { value: '100% Verified', label: 'Automated CI Suites', tone: 'text-[var(--accent-lab)]' },
  { value: '0 CLS', label: 'Zero Layout Shift', tone: 'text-[var(--accent-signal)]' },
];

export default function ChangelogPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-4xl mx-auto space-y-12">
        <PageHeader
          kicker="Continuous Architecture Log"
          title="Public Engineering Changelog"
          lead="A transparent, chronological record of every architectural evolution, performance optimization, and algorithm implementation, structured by Problem, Implementation, and Quantified Result."
          aside={
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
              <GitBranch aria-hidden className="size-3" />
              BRANCH: V2 (ACTIVE)
            </span>
          }
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className={`${statCard} text-center ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <div className={`font-display text-2xl font-black ${s.tone}`}>{s.value}</div>
              <div className={`mt-1 ${statLabel} text-[11px]`}>{s.label}</div>
            </Reveal>
          ))}
        </div>

        <ChangelogTimeline />
      </div>
    </main>
  );
}
