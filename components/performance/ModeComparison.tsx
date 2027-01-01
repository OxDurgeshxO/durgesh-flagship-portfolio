import React from "react";
import { MODE_COMPARISONS } from "@/lib/performance";
import { Reveal, SectionHeading } from "@/components/redesign/ui";

export default function ModeComparison() {
  return (
    <section aria-labelledby="mode-matrix">
      <SectionHeading id="mode-matrix" kicker="Modes" title="Engineering Mode Matrix & Resource Allocation" />
      <Reveal>
        <div
          className="glass overflow-x-auto rounded-[14px] border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          tabIndex={0}
          role="region"
          aria-label="Engineering Mode Matrix and Resource Allocation"
        >
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/60 font-mono text-body">
                <th scope="col" className="p-3.5">Subsystem Feature</th>
                <th scope="col" className="p-3.5 text-primary">Immersive Mode</th>
                <th scope="col" className="p-3.5 text-primary">Balanced Mode</th>
                <th scope="col" className="p-3.5 text-[var(--accent-lab)]">Low-Bandwidth Mode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              {MODE_COMPARISONS.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-primary/5">
                  <th scope="row" className="p-3.5 font-semibold text-ink">{row.feature}</th>
                  <td className="p-3.5">{row.immersive}</td>
                  <td className="p-3.5">{row.balanced}</td>
                  <td className="p-3.5 font-mono text-[var(--accent-lab)]">{row.lowBandwidth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
