import React from 'react';
import { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { AiLabShell } from '@/components/lab/AiLabShell';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { btnGhost, PageHeader } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'Interactive AI Lab | Durgesh Dutt Sinha (Edge ML & Computer Vision)',
  alternates: {
    canonical: '/lab',
  },
  description:
    'Live interactive sandbox for RoleRadar NLP scoring, FitTrack computer vision joint kinematics, and MarketMatch RFM customer segmentation. Sub-50ms latency, zero server persistence.',
  openGraph: {
    title: 'Interactive AI & Edge ML Sandbox | Durgesh Dutt Sinha',
    description:
      'Run live machine learning models in your browser: ATS NLP scoring, real-time pose estimation, and PCA cluster projections.',
  },
};

export default function AiLabPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-6xl mx-auto space-y-12">
        <PageHeader
          kicker="Applied Machine Learning & Computer Vision"
          title="Interactive AI Engineering Lab"
          lead="Execute real-time client-side heuristics and edge inference workloads directly in your browser. Every model and mathematical routine runs with sub-50ms latency and zero server-side state retention."
          aside={
            <a href="/skillverse/index.html" className={`${btnGhost} text-primary`}>
              <Sparkles aria-hidden className="size-4" />
              Open Skillverse 3D
            </a>
          }
        />

        <AiLabShell />
      </div>
    </main>
  );
}
