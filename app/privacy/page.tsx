import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Camera, Mic, Cpu, Database, EyeOff, Lock, Server, Terminal } from 'lucide-react';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { card, btnPrimary, PageHeader, Reveal } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'Privacy Center & Data Policy | Durgesh Dutt Sinha',
  alternates: {
    canonical: '/privacy',
  },
  description:
    'What this site sends, stores and never asks for.',
  openGraph: {
    title: 'Privacy Center | Durgesh Dutt Sinha Portfolio',
    description:
      'What this site sends, stores and never asks for.',
  },
};

const POLICIES = [
  {
    icon: Camera,
    title: 'Camera',
    badge: 'Never Used',
    description:
      'This site never asks for your camera. The browser is told to block camera and microphone access on every page.',
  },
  {
    icon: Mic,
    title: 'Microphone and Sound',
    badge: 'Never Recorded',
    description:
      'This site never asks for your microphone. The robot guide makes its sounds in your browser, and they are muted until you turn them on.',
  },
  {
    icon: Cpu,
    title: 'AI Lab Demos',
    badge: 'Browser Only',
    description:
      'The lab demos run in your browser. Resume text you paste is not sent to a server or saved.',
  },
  {
    icon: Database,
    title: 'What Is Stored',
    badge: 'No Database',
    description:
      'Your settings, such as theme and visual mode, stay in your own browser. When you use the contact form, your IP address is kept for about two minutes to stop spam.',
  },
  {
    icon: Server,
    title: 'Other Services',
    badge: 'Short List',
    description:
      'Cloudflare hosts the site and can check contact form submissions for spam. GitHub provides repository data and images. Resend delivers contact form messages by email.',
  },
  {
    icon: Lock,
    title: 'Contact Form',
    badge: 'Sent by Email',
    description:
      'Your name, email address and message are sent over HTTPS and delivered to me by email through Resend. They are not kept in a database.',
  },
  {
    icon: EyeOff,
    title: 'Zero Tracking & No Ad Networks',
    badge: '100% Tracker-Free',
    description:
      'This site uses no tracking cookies, third-party analytics pixels (such as Google Analytics or Meta Pixel), or fingerprinting scripts. Session events are logged locally to the browser console for debugging.',
  },
  {
    icon: Terminal,
    title: 'Numbers in the Demos',
    badge: 'Labelled',
    description:
      'The rep counting demo is an animation with generated movement. The customer segments are saved results from a model trained on synthetic data.',
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-4xl mx-auto space-y-12">
        <PageHeader
          kicker="Privacy"
          title="Privacy Center"
          lead="The only personal data this site receives is what you type into the contact form. There is no tracking and no database."
          aside={
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-lab)]">
              <ShieldCheck aria-hidden className="size-3.5" />
              NO TRACKING
            </span>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {POLICIES.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={(i % 2) * 0.06} className={`${card} group p-6`}>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex size-10 items-center justify-center rounded-[10px] border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-body">{p.badge}</span>
                </div>
                <h2 className="mb-2 font-display text-base font-bold text-ink">{p.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[14px] border border-primary/40 bg-primary/10 p-6 sm:flex-row sm:items-center md:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-primary/20 blur-3xl" />
          <div>
            <h2 className="mb-1 font-display text-lg font-bold text-ink">No Camera or Microphone</h2>
            <p className="text-sm text-body">
              Nothing on this site asks for your camera or microphone. If a page here ever does, please tell me.
            </p>
          </div>
          <Link href="/lab" className={`${btnPrimary} shrink-0`}>
            Explore AI Lab
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
