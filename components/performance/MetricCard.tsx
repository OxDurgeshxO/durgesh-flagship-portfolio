import React from "react";
import { PerformanceMetric } from "@/lib/performance";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { cardLift } from "@/components/redesign/ui";

interface Props {
  metric: PerformanceMetric;
}

export default function PerformanceMetricCard({ metric }: Props) {
  return (
    <div className={`${cardLift} flex h-full flex-col p-5`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{metric.category}</span>
        {metric.evidence === "measured" ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-lab)]">
            <CheckCircle2 aria-hidden className="size-3" />
            Measured
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-warm-border)] bg-[var(--accent-warm-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-warm)]">
            <AlertCircle aria-hidden className="size-3" />
            Budget {metric.target}
          </span>
        )}
      </div>

      <div className="mb-1 font-display text-3xl font-black tracking-tight text-ink">{metric.value}</div>

      <h3 className="mb-1.5 text-sm font-bold text-primary">{metric.name}</h3>

      <p className="mb-3 flex-1 text-xs leading-relaxed text-muted-foreground">{metric.description}</p>

      <div className="border-t border-border pt-2 font-mono text-[10px] text-muted-foreground">Source: {metric.source}</div>
    </div>
  );
}
