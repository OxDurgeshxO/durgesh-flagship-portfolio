"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, FileText, ArrowRight, CheckCircle2, MapPin, Briefcase, Eye, X, Gauge } from "lucide-react";
import { OWNER } from "@/lib/data";
import { btnGhost, btnOutline, chip, ctaShine, eyebrow, focusRing, iconBtn, PulseDot } from "@/components/redesign/ui";

// Transform-only entrance, same curve as HeroV2.
const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] as const },
});

export default function RecruiterHero() {
  const [previewOpen, setPreviewOpen] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    if (previewOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewOpen]);

  return (
    <header className="pb-12 pt-4">
      <motion.div {...rise(0)} className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span className={eyebrow}>
          <PulseDot />
          Recruiter &amp; Hiring Manager Fast Track
        </span>
        <Link href="/" className={`${btnGhost} font-mono text-xs`}>
          Switch to the immersive portfolio
          <ArrowRight aria-hidden className="size-3.5 text-primary" />
        </Link>
      </motion.div>

      <motion.h1 {...rise(1)} className="font-display text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
        <span className="gradient-text">{OWNER.name}</span>
      </motion.h1>

      <motion.p {...rise(2)} className="mt-4 font-mono text-base text-ink md:text-lg">
        {OWNER.title}
      </motion.p>

      <motion.p {...rise(3)} className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-body">
        MCA (AIML) scholar at Sri Balaji University Pune building production-grade AI systems, multi-modal computer vision pipelines, and resilient full-stack web platforms with sub-50ms inference.
      </motion.p>

      <motion.ul {...rise(4)} aria-label="Candidate details" className="mt-6 flex flex-wrap gap-2.5">
        <li className={chip}>
          <Briefcase aria-hidden className="size-3.5 text-primary" /> Target: AIML Engineer • GenAI Developer • Full-Stack Architect
        </li>
        <li className={chip}>
          <MapPin aria-hidden className="size-3.5 text-primary" /> Pune, Maharashtra, India (Open to Relocation &amp; Remote)
        </li>
        <li className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-lab)]">
          <CheckCircle2 aria-hidden className="size-3.5" /> Available Immediately for 2026 Opportunities
        </li>
      </motion.ul>

      <motion.div {...rise(5)} className="mt-8 flex flex-wrap items-center gap-3">
        <a href="/resume.pdf" download="Durgesh_Dutt_Sinha_Resume.pdf" className={ctaShine}>
          <Download aria-hidden className="size-4" />
          Download PDF Resume (ATS Optimized)
        </a>
        <button type="button" onClick={() => setPreviewOpen(true)} className={btnOutline} title="Open in-page PDF preview">
          <Eye aria-hidden className="size-4 text-primary" />
          Quick Preview PDF
        </button>
        <Link href="/resume" className={btnOutline}>
          <FileText aria-hidden className="size-4 text-primary" />
          View HTML Resume
        </Link>
        <Link href="/performance" className={`${btnGhost} font-mono text-xs`}>
          <Gauge aria-hidden className="size-4" />
          Performance Center
        </Link>
      </motion.div>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Verified ATS Resume Preview"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay-scrim)] p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[85vh] w-full max-w-4xl flex-col rounded-2xl border border-border bg-card p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-3 text-sm font-bold text-ink">
                <FileText aria-hidden className="size-4 text-primary" />
                <span>Verified ATS Resume Preview</span>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ml-2 rounded text-xs font-normal text-primary underline hover:text-ink ${focusRing}`}
                >
                  Open in New Tab ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setPreviewOpen(false)}
                className={iconBtn}
                aria-label="Close preview (Escape)"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>
            <iframe src="/resume.pdf#toolbar=0" className="w-full flex-1 rounded-xl border-0 bg-white" title="Resume Preview" />
          </div>
        </div>
      )}
    </header>
  );
}
