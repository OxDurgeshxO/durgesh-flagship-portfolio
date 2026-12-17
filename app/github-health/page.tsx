import React from 'react';
import { Metadata } from 'next';
import { Calendar } from 'lucide-react';
import { HealthDashboardClient } from '@/components/github-health/HealthDashboardClient';
import { GITHUB_HEALTH_SNAPSHOT_DATE } from '@/lib/github-health';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { PageHeader } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'GitHub Project Health & Technical Snapshot | Durgesh Dutt Sinha',
  description:
    'Point-in-time snapshot of public repositories across the Durgesh portfolio ecosystem, recorded ' + GITHUB_HEALTH_SNAPSHOT_DATE + '.',
  alternates: {
    canonical: '/github-health',
  },
  openGraph: {
    title: 'GitHub Repository Health & Technical Snapshot | Durgesh Dutt Sinha',
    description:
      'Recorded repository snapshot from ' + GITHUB_HEALTH_SNAPSHOT_DATE + ': architectures, languages, licences and last commit dates. Each project links to its public repository so the details can be confirmed at the source.',
  },
};

export default function GitHubHealthPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-6xl mx-auto space-y-12">
        <PageHeader
          kicker="Point-in-time Repository Snapshot"
          title="GitHub Repository Technical Snapshot"
          lead={
            <>
              A recorded snapshot of the public repositories behind these projects as of {GITHUB_HEALTH_SNAPSHOT_DATE}: languages,
              licences, stars and last commit dates. This page is not a live feed. Each entry links to its repository so every detail
              can be confirmed at the source.
            </>
          }
          aside={
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-signal-border)] bg-[var(--accent-signal-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-signal)]">
              <Calendar aria-hidden className="size-3.5" />
              AUDIT SNAPSHOT (as of {GITHUB_HEALTH_SNAPSHOT_DATE})
            </span>
          }
        />

        <HealthDashboardClient />
      </div>
    </main>
  );
}
