import React from 'react';
import { CheckCircle2, Clock, FlaskConical, ShieldCheck, GitPullRequest, Calendar } from 'lucide-react';

interface StatusBadgeProps {
  status: 'production' | 'active' | 'experimental';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  if (status === 'production') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-lab-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-lab)] border border-[var(--accent-lab-border)]">
        <CheckCircle2 className="h-3 w-3" />
        Production-Ready
      </span>
    );
  }
  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-signal-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-signal)] border border-[var(--accent-signal-border)]">
        <Clock className="h-3 w-3" />
        Active Development
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-warm-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-warm)] border border-[var(--accent-warm-border)]">
      <FlaskConical className="h-3 w-3" />
      Experimental
    </span>
  );
}

export function CiBadge({ status }: { status: 'passing' | 'running' | 'none' }) {
  if (status === 'passing') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-lab-bg)] px-2 py-0.5 text-[11px] font-mono text-[var(--accent-lab)] border border-[var(--accent-lab-border)]">
        <ShieldCheck className="h-3 w-3" />
        CI: Passing
      </span>
    );
  }
  if (status === 'running') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-card px-2 py-0.5 text-[11px] font-mono text-muted-foreground border border-border-strong">
        <GitPullRequest className="h-3 w-3" />
        CI: Running
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-card px-2 py-0.5 text-[11px] font-mono text-muted-foreground border border-border">
      Verified Repo
    </span>
  );
}

export function AuditDateBadge({ date }: { date: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted/20 px-2.5 py-1 text-xs font-mono text-muted-foreground">
      <Calendar className="h-3 w-3" />
      <span>as of {date}</span>
    </div>
  );
}
