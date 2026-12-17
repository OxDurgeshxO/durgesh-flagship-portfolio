import React from 'react';
import { GitCommit, Tag, CheckCircle2, ArrowRight, AlertTriangle, Wrench, Trophy } from 'lucide-react';
import { ChangelogEntry } from '@/lib/changelog';
import { cardLift } from '@/components/redesign/ui';

interface Props {
  entry: ChangelogEntry;
}

export function ChangelogEntryCard({ entry }: Props) {
  const categoryColor = {
    architecture: 'text-primary border-primary/40 bg-primary/10',
    aiml: 'text-[var(--accent-lab)] border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)]',
    performance: 'text-[var(--accent-signal)] border-[var(--accent-signal-border)] bg-[var(--accent-signal-bg)]',
    security: 'text-[var(--accent-warm)] border-[var(--accent-warm-border)] bg-[var(--accent-warm-bg)]',
    cicd: 'text-[var(--accent-work)] border-[var(--accent-work-border)] bg-[var(--accent-work-bg)]',
  }[entry.category];

  return (
    <article className={`${cardLift} space-y-6 p-6 md:p-7`}>
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-primary/10 px-3 py-1 text-sm font-mono font-bold text-primary border border-primary/20">
            {entry.version}
          </span>
          <span className={`rounded-lg px-2.5 py-1 text-xs font-mono font-semibold uppercase border ${categoryColor}`}>
            {entry.category}
          </span>
          <span className="text-xs text-muted-foreground font-mono">{entry.date}</span>
        </div>

        {entry.commitSha && (
          <div className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
            <GitCommit className="h-3.5 w-3.5" />
            <span>{entry.commitSha}</span>
          </div>
        )}
      </div>

      {/* Release Title & Summary */}
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{entry.releaseName}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{entry.summary}</p>
      </div>

      {/* Problem - Implementation - Result Structured Engineering Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Problem */}
        <div className="rounded-xl border border-secondary/30 bg-secondary/5 p-4 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-secondary uppercase tracking-wider font-mono">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>Problem</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{entry.problem}</p>
        </div>

        {/* Implementation */}
        <div className="rounded-xl border border-[var(--accent-signal-border)] bg-[var(--accent-signal-bg)] p-4 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--accent-signal)] uppercase tracking-wider font-mono">
            <Wrench className="h-3.5 w-3.5 shrink-0" />
            <span>Implementation</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{entry.implementation}</p>
        </div>

        {/* Result */}
        <div className="rounded-xl border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] p-4 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--accent-lab)] uppercase tracking-wider font-mono">
            <Trophy className="h-3.5 w-3.5 shrink-0" />
            <span>Quantified Result</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{entry.result}</p>
        </div>
      </div>

      {/* Key Highlights */}
      <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2">
        <div className="text-xs font-semibold text-foreground uppercase tracking-wider font-mono">
          Shipped Features & Architectural Enhancements:
        </div>
        <ul className="space-y-1.5">
          {entry.highlights.map((h, i) => (
            <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-lab)] shrink-0 mt-0.5" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] font-mono text-muted-foreground border border-border/40"
          >
            <Tag className="h-2.5 w-2.5" />
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
