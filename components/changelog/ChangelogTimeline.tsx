import React from 'react';
import { CHANGELOG_DATA } from '@/lib/changelog';
import { ChangelogEntryCard } from './ChangelogEntryCard';
import { Reveal } from '@/components/redesign/ui';

export function ChangelogTimeline() {
  return (
    <div className="relative my-8">
    <ol className="space-y-12 border-l border-border-strong pl-6 sm:pl-8">
      {CHANGELOG_DATA.map((entry, index) => (
        <li key={entry.version} className="relative">
          <span aria-hidden className="absolute -left-[31px] top-7 flex items-center justify-center sm:-left-[39px]">
            <span
              className={`flex size-4 items-center justify-center rounded-full border-2 bg-[var(--bg-primary)] ${
                index === 0 ? 'scale-125 border-primary' : 'border-border-strong'
              }`}
            >
              {index === 0 && <span className="size-1.5 rounded-full bg-primary" />}
            </span>
          </span>
          <Reveal delay={Math.min(index, 3) * 0.05}>
            <ChangelogEntryCard entry={entry} />
          </Reveal>
        </li>
      ))}
    </ol>
    </div>
  );
}
