"use client";
import React, { useEffect } from 'react';
import Link from 'next/link'
import { OWNER } from '@/lib/data'
import { ArrowUp, Activity, Briefcase, FileText, FlaskConical, Gauge, Github, History, Linkedin, Mail } from 'lucide-react'

const SITE_LINKS = [
  { href: '/recruiter', label: 'Recruiter Fast Track', Icon: Briefcase },
  { href: '/resume', label: 'ATS Résumé', Icon: FileText },
  { href: '/lab', label: 'AI Engineering Lab', Icon: FlaskConical },
  { href: '/github-health', label: 'Code Health', Icon: Activity },
  { href: '/changelog', label: 'Changelog', Icon: History },
  { href: '/performance', label: 'Performance Center', Icon: Gauge },
]

const SOCIALS = [
  { href: OWNER.github, label: 'GitHub', Icon: Github, external: true },
  { href: OWNER.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
  { href: `mailto:${OWNER.email}`, label: 'Email', Icon: Mail, external: false },
]

const PORTFOLIO_REPO = 'https://github.com/OxDurgeshxO/durgesh-flagship-portfolio'
const PORTFOLIO_LIVE = 'https://durgesh-portfolio.pages.dev'

export default function Footer() {
  useEffect(() => {
    console.log(
      "%c CYBER RONIN // NEURAL CORE %c\n%cDurgesh Dutt Sinha - AI/ML Engineer & Full-Stack Architect\nInterested in production architectures or collaborating? Email: durgeshdsinha@gmail.com\nPress Cmd+K for command palette navigation.",
      "background: #7c3aed; color: #fff; font-weight: bold; font-size: 13px; padding: 4px 8px; border-radius: 4px;",
      "",
      "color: #a855f7; font-family: monospace; font-size: 11px; font-weight: normal;"
    );
  }, []);
  return (
    <footer className="relative border-t border-border/60 px-4 sm:px-6 pt-12 pb-10 text-sm text-muted-foreground">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gradient-start)]/60 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="font-mono text-xl font-bold tracking-tight gradient-text">DDS</Link>
          <p className="mt-3 text-body">{OWNER.title}. Building useful AI products and intelligent interfaces from {OWNER.location.split(",")[0]}.</p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                className="grid size-10 place-items-center rounded-xl border border-border bg-muted/40 text-body transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Icon aria-hidden className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
          {SITE_LINKS.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className="group inline-flex items-center gap-2 rounded text-body transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Icon aria-hidden className="size-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs sm:flex-row">
        <p>
          © {new Date().getFullYear()} {OWNER.name} · Built with Next.js 15, React 19, Three.js and Framer Motion ·{" "}
          <a href={PORTFOLIO_REPO} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary">Source<span className="sr-only"> (opens in a new tab)</span></a>
          {" "}·{" "}
          <a href={PORTFOLIO_LIVE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary">Live site<span className="sr-only"> (opens in a new tab)</span></a>
        </p>
        <a href="#main-content" className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-body transition-colors hover:border-primary/50 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <ArrowUp aria-hidden className="size-3.5" /> Back to top
        </a>
      </div>
    </footer>
  )
}
