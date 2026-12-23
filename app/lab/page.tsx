import React from 'react';
import { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { AiLabShell } from '@/components/lab/AiLabShell';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { btnGhost, PageHeader } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'AI Lab | Durgesh Dutt Sinha',
  alternates: {
    canonical: '/lab',
  },
  description:
    'Small browser demos: resume keyword matching, how rep counting works, customer segments from MarketMatch-AI, and a tokenizer.',
  openGraph: {
    title: 'AI Lab | Durgesh Dutt Sinha',
    description:
      'Small browser demos that explain ideas behind my projects.',
  },
};

export default function AiLabPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-6xl mx-auto space-y-12">
        <PageHeader
          kicker="Applied Machine Learning"
          title="Interactive AI Engineering Lab"
          lead="Small demos that explain ideas behind my projects. They run in your browser, and nothing you type is sent to a server."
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
