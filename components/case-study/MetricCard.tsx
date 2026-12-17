import React from "react";
import { cardLift } from "@/components/redesign/ui";

interface Props {
  label: string;
  value: string;
  detail: string;
  accentColor?: string;
}

export default function MetricCard({ label, value, detail, accentColor = "var(--primary)" }: Props) {
  return (
    <div className={`${cardLift} relative overflow-hidden p-5`}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
      <div className="mb-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mb-2 font-display text-2xl font-extrabold tracking-tight md:text-3xl" style={{ color: accentColor }}>
        {value}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
    </div>
  );
}
