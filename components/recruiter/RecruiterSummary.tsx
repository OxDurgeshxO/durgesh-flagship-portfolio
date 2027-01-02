"use client";

import React, { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { CASE_STUDIES, FLAGSHIP_ORDER } from "@/lib/case-studies";
import { COPY_SUMMARY } from "@/lib/resume";
import { copyToClipboard } from "@/lib/clipboard";
import { card, focusRing, Reveal } from "@/components/redesign/ui";

const CANDIDATE_SUMMARY = `${COPY_SUMMARY}
Projects:
${FLAGSHIP_ORDER.slice(0, 3).map((slug) => `- ${CASE_STUDIES[slug].title}: ${CASE_STUDIES[slug].tagline}.`).join("\n")}`;

export default function RecruiterSummary() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(CANDIDATE_SUMMARY);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <Reveal as="section" className={`${card} mb-16 p-6 md:p-8`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles aria-hidden className="size-4" />
          </span>
          <h2 className="font-display text-lg font-bold tracking-tight text-ink">Short summary to copy</h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-xs font-semibold text-primary transition-colors hover:bg-primary/20 ${focusRing}`}
          aria-label="Copy candidate executive summary to clipboard"
        >
          {copied ? <Check aria-hidden className="size-3.5 text-[var(--accent-lab)]" /> : <Copy aria-hidden className="size-3.5" />}
          <span aria-live="polite">{copied ? "Copied to Clipboard!" : "Copy Summary"}</span>
        </button>
      </div>

      <p className="select-all whitespace-pre-line rounded-[10px] border border-border bg-[var(--bg-primary)]/70 p-4 font-mono text-xs leading-relaxed text-body">
        {CANDIDATE_SUMMARY}
      </p>
    </Reveal>
  );
}
