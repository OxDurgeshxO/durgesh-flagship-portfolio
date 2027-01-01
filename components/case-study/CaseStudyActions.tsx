"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, FileText, Share2, Check } from "lucide-react";
import { CaseStudy } from "@/lib/case-studies";
import { copyToClipboard } from "@/lib/clipboard";
import { btnGhost, btnOutline, card, btnPrimary, Reveal } from "@/components/redesign/ui";

interface Props {
  caseStudy: CaseStudy;
}

export default function CaseStudyActions({ caseStudy }: Props) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      const ok = await copyToClipboard(window.location.href);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    }
  };

  return (
    <Reveal className={`${card} my-14 p-8 text-center md:p-10`}>
      <h2 className="mb-2 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">Explore More or Review Credentials</h2>
      <p className="mx-auto mb-7 max-w-lg text-sm text-muted-foreground">
        Ready to see how {caseStudy.title} fits into real-world production engineering?
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {caseStudy.demoUrl && (
          <a href={caseStudy.demoUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
            <ExternalLink aria-hidden className="size-4" />
            Launch Live App
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
        <button type="button" onClick={handleShare} className={btnOutline} title="Copy direct link to this case study">
          {copied ? <Check aria-hidden className="size-4 text-[var(--accent-lab)]" /> : <Share2 aria-hidden className="size-4 text-primary" />}
          <span aria-live="polite">{copied ? "Link Copied to Clipboard!" : "Share Case Study"}</span>
        </button>
        <a href={caseStudy.githubUrl} target="_blank" rel="noopener noreferrer" className={btnOutline}>
          <Github aria-hidden className="size-4 text-primary" />
          View Source Code
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <Link href="/resume" className={btnOutline}>
          <FileText aria-hidden className="size-4 text-primary" />
          View Full Resume
        </Link>
        <Link href="/#projects" className={`${btnGhost} font-mono text-xs`}>
          <ArrowLeft aria-hidden className="size-3.5" />
          All Projects
        </Link>
      </div>
    </Reveal>
  );
}
