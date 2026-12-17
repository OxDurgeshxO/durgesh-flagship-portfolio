'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FileText, Activity, Users, ArrowUpRight, ShieldCheck, Zap, Lock, Hash } from 'lucide-react';
import ResumeAnalyzerDemo from './ResumeAnalyzerDemo';
import { FitTrackDemo } from './FitTrackDemo';
import MarketMatchDemo from './MarketMatchDemo';
import TokenCounterDemo from './TokenCounterDemo';
import PrivacyNotice from './PrivacyNotice';
import { cn } from '@/lib/utils';
import { focusRing, Reveal, statCard, statLabel } from '@/components/redesign/ui';

type TabKey = 'resume' | 'fittrack' | 'marketmatch' | 'tokenizer';

const TABS = [
  { id: 'resume' as TabKey, name: 'RoleRadar', subtitle: 'ATS Scoring & Skill Gaps', icon: FileText, caseStudy: '/work/roleradar' },
  { id: 'fittrack' as TabKey, name: 'FitTrack Kinematics', subtitle: 'Pose Angle & Rep Counter', icon: Activity, caseStudy: '/work/fittrack' },
  { id: 'marketmatch' as TabKey, name: 'MarketMatch AI', subtitle: 'RFM Clustering & 2D PCA', icon: Users, caseStudy: '/work/marketmatch-ai' },
  { id: 'tokenizer' as TabKey, name: 'Subword Tokenizer', subtitle: 'BPE Segmentation & Pricing', icon: Hash, caseStudy: '/work/roleradar' },
];

const STATS = [
  { label: 'Inference Latency', value: 'Sub-50ms Edge Target', icon: Zap, tone: 'bg-[var(--accent-lab-bg)] text-[var(--accent-lab)]' },
  { label: 'Zero Persistence', value: 'Ephemeral In-Memory Only', icon: ShieldCheck, tone: 'bg-[var(--accent-signal-bg)] text-[var(--accent-signal)]' },
  { label: 'Privacy First', value: 'Client-Side Edge Sandbox', icon: Lock, tone: 'bg-primary/10 text-primary' },
];

export function AiLabShell() {
  const [activeTab, setActiveTab] = useState<TabKey>('resume');

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') as TabKey;
      if (['resume', 'fittrack', 'marketmatch', 'tokenizer'].includes(hash)) {
        setActiveTab(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const activeTabMeta = TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className={`${statCard} flex items-center gap-3.5`}>
            <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${s.tone}`}>
              <s.icon aria-hidden className="size-5" />
            </span>
            <div>
              <div className={statLabel}>{s.label}</div>
              <div className="font-display text-lg font-bold text-ink">{s.value}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="flex flex-col items-stretch justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
        <div role="group" aria-label="Choose a demo" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-[background-color,border-color,color,transform] duration-200',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-black/25'
                    : 'glass border border-border text-body hover:border-primary/50 hover:text-ink motion-safe:hover:-translate-y-0.5',
                  focusRing,
                )}
              >
                <Icon aria-hidden className="size-4" />
                <span>
                  <span className="block font-semibold leading-none">{tab.name}</span>
                  <span className={`mt-1 block text-[10px] ${isActive ? 'text-primary-foreground/85' : 'text-muted-foreground'}`}>{tab.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        <Link
          href={activeTabMeta.caseStudy}
          className={`group inline-flex items-center gap-1.5 self-start rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 sm:self-auto ${focusRing}`}
        >
          Deep Case Study
          <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <Reveal key={activeTab}>
        {activeTab === 'resume' && <ResumeAnalyzerDemo />}
        {activeTab === 'fittrack' && <FitTrackDemo />}
        {activeTab === 'marketmatch' && <MarketMatchDemo />}
        {activeTab === 'tokenizer' && <TokenCounterDemo />}
      </Reveal>

      <PrivacyNotice />
    </div>
  );
}
