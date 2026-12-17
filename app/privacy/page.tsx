import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Camera, Mic, Cpu, Database, EyeOff, Lock, Server, Terminal } from 'lucide-react';
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { cardLift, ctaShine, PageHeader, Reveal } from '@/components/redesign/ui'

export const metadata: Metadata = {
  title: 'Privacy Center & Data Policy | Durgesh Dutt Sinha',
  alternates: {
    canonical: '/privacy',
  },
  description:
    'Comprehensive disclosure of local browser-only processing, zero-persistence AI execution, camera isolation, and telemetry transparency.',
  openGraph: {
    title: 'Privacy Center | Durgesh Dutt Sinha Portfolio',
    description:
      'Zero server persistence, client-side MediaPipe kinematics, and strict ephemeral compute guarantees.',
  },
};

const POLICIES = [
  {
    icon: Camera,
    title: 'Camera & Vision Access',
    badge: 'Client-Isolated',
    description:
      'Camera access is requested exclusively inside the FitTrack AI Lab module after explicit user opt-in ("Enable Camera"). Video frames are processed entirely in local memory via HTML5 Canvas and MediaPipe Web Workers. Zero frames, recordings, or biometric embeddings are transmitted or persisted to any cloud server.',
  },
  {
    icon: Mic,
    title: 'Audio & Companion Synthesis',
    badge: 'Zero Microphone Access',
    description:
      'This application never requests, accesses, or records audio through your microphone. Audio synthesis in the 3D CyberBot companion is generated dynamically in-browser via the Web Audio API (sine-wave oscillators). Audio is muted by default and can be toggled at any time.',
  },
  {
    icon: Cpu,
    title: 'AI Input Handling & Ephemeral Compute',
    badge: 'Zero State Retention',
    description:
      'Resume excerpts in the RoleRadar analyzer and customer metrics in the MarketMatch sandbox are evaluated either directly in your browser or within stateless Edge serverless functions. Text inputs are discarded from memory immediately after scoring.',
  },
  {
    icon: Database,
    title: 'Data Retention & Databases',
    badge: 'No Persistent Database',
    description:
      'The portfolio website does not connect to any tracking databases or profile storage. User preferences (such as dark mode, experience mode, or audio mute) are stored strictly in your browser’s localStorage and never leave your machine.',
  },
  {
    icon: Server,
    title: 'Third-Party APIs & Cloud Providers',
    badge: 'Minimal Surface',
    description:
      'External communications are restricted to: Cloudflare Pages (hosting and CDN edge delivery), GitHub REST API (fetching public repository star counts with fallback cache), and Resend (dispatching direct contact form submissions).',
  },
  {
    icon: Lock,
    title: 'Contact Form Transmission',
    badge: 'Encrypted In-Flight',
    description:
      'Messages submitted via the contact form are validated against strict length and schema limits, rate-limited by IP, and dispatched directly over TLS-encrypted HTTPS to the email provider. Message contents are not logged or stored in intermediary databases.',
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
    title: 'Local Processing Guarantees',
    badge: 'Edge & Browser Native',
    description:
      'All interactive ML demonstrations (33-point pose landmark trigonometry, 2D PCA vector projections, DBSCAN clustering) are executed client-side using JavaScript math libraries and Web Workers.',
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-4xl mx-auto space-y-12">
        <PageHeader
          kicker="Security & Privacy Architecture"
          title="Privacy Center & Zero-Persistence Policy"
          lead="Every interactive feature in this portfolio is engineered with strict data minimization principles. We do not collect, sell, or retain personal data."
          aside={
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-lab)]">
              <ShieldCheck aria-hidden className="size-3.5" />
              ZERO PERSISTENCE AUDITED
            </span>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {POLICIES.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={(i % 2) * 0.06} className={`${cardLift} group p-6`}>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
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

        <Reveal className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl border border-primary/40 bg-primary/10 p-6 sm:flex-row sm:items-center md:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-primary/20 blur-3xl" />
          <div>
            <h2 className="mb-1 font-display text-lg font-bold text-ink">Explicit User Consent Rule</h2>
            <p className="text-sm text-body">
              Camera, microphone, and heavy WebGL processing will <strong>never</strong> activate automatically without an intentional user
              click or preference selection.
            </p>
          </div>
          <Link href="/lab" className={`${ctaShine} shrink-0`}>
            Explore AI Lab
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
