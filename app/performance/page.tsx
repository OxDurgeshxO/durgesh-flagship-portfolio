import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BarChart3, Briefcase, FileText } from "lucide-react";
import { PERFORMANCE_METRICS, PERFORMANCE_REVIEW_DATE } from "@/lib/performance";
import PerformanceMetricCard from "@/components/performance/MetricCard";
import PerformanceModeToggle from "@/components/performance/PerformanceModeToggle";
import ModeComparison from "@/components/performance/ModeComparison";
import WebGLStats from "@/components/performance/WebGLStats";
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { btnGhost, PageHeader, Reveal, SectionHeading } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: "Performance Center | Durgesh Dutt Sinha",
  description:
    "Core Web Vitals budgets and the measured production build footprint, plus persistent Immersive, Balanced, and Low-Bandwidth experience mode controls.",
  alternates: {
    canonical: "/performance",
  },
};

export default function PerformancePage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-5xl mx-auto space-y-14">
        <PageHeader
          back={{ href: "/", label: "Back to Immersive Home" }}
          kicker="Frontend & WebGL Performance Center"
          title="Performance Budgets & Build Footprint"
          lead="Every feature on this portfolio is engineered against strict performance budgets. Figures on this page are labelled with whether they were actually observed: the build footprint comes from the production build output, while the Core Web Vitals entries are declared budgets that no committed tool has yet verified."
          aside={
            <nav aria-label="Related pages" className="flex items-center gap-1">
              <Link href="/recruiter" className={btnGhost}>
                <Briefcase aria-hidden className="size-4 text-primary" />
                Recruiter Fast Track
              </Link>
              <Link href="/resume" className={btnGhost}>
                <FileText aria-hidden className="size-4 text-primary" />
                HTML Resume
              </Link>
            </nav>
          }
        >
          <span className="inline-flex items-center rounded-full border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-lab)]">
            Reviewed: {PERFORMANCE_REVIEW_DATE}
          </span>
        </PageHeader>

        <WebGLStats />

        <PerformanceModeToggle />

        <section aria-labelledby="perf-metrics">
          <SectionHeading id="perf-metrics" kicker="Budgets" title="Core Web Vitals Budgets & Measured Build Footprint" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERFORMANCE_METRICS.map((metric, i) => (
              <Reveal key={metric.name} delay={Math.min(i, 5) * 0.04}>
                <PerformanceMetricCard metric={metric} />
              </Reveal>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <BarChart3 aria-hidden className="size-3.5" />
            &ldquo;Measured&rdquo; figures come from the production build; budgets are targets.
          </p>
        </section>

        <ModeComparison />
      </div>
    </main>
  );
}
