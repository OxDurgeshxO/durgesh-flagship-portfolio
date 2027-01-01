import React from "react";
import { Reveal } from "@/components/redesign/ui";

interface Props {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export default function CaseStudySection({ title, subtitle, children, icon }: Props) {
  return (
    <Reveal as="section" className="mb-14">
      <div className="mb-5 flex items-center gap-3.5">
        {icon && (
          <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-primary/30 bg-primary/10 text-primary">
            {icon}
          </span>
        )}
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink md:text-2xl">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <div className="space-y-4 text-sm leading-relaxed text-body md:text-base">{children}</div>
    </Reveal>
  );
}
