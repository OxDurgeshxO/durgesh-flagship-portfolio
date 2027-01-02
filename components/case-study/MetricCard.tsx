import React from "react";
import { statCard, statLabel } from "@/components/redesign/ui";

interface Props {
  label: string;
  value: string;
  detail: string;
}

export default function MetricCard({ label, value, detail }: Props) {
  return (
    <div className={statCard}>
      <div className={statLabel}>{label}</div>
      <div className="my-2 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">{value}</div>
      <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
    </div>
  );
}
