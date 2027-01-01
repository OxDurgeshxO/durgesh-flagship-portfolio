"use client";

import { copyToClipboard } from "@/lib/clipboard";
import React, { useState } from "react";
import Link from "next/link";
import { Download, Printer, Copy, Check, ArrowLeft, Palette } from "lucide-react";
import { OWNER } from "@/lib/data";
import { btnPrimary, focusRing } from "@/components/redesign/ui";

export type ResumeTheme = "pure-white" | "warm-ivory" | "light-gray";

interface ResumeActionsProps {
  currentTheme?: ResumeTheme;
  onThemeChange?: (theme: ResumeTheme) => void;
}

export default function ResumeActions({
  currentTheme = "pure-white",
  onThemeChange,
}: ResumeActionsProps) {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = async () => {
    const text = `${OWNER.name} — ${OWNER.title}
MCA (AIML) at Sri Balaji University Pune (2025–2027) | UNLOX® AI Fellow | Be10x AI Cohort Member.
Autonomous AI systems, Computer Vision (CNNs), Next.js 16, TypeScript, Drizzle ORM, Scikit-Learn.
Email: ${OWNER.email} | GitHub: ${OWNER.github}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const themes: { id: ResumeTheme; name: string; bgClass: string; desc: string }[] = [
    { id: "pure-white", name: "Pure White", bgClass: "bg-white border-slate-300", desc: "ATS Gold Standard (Recommended)" },
    { id: "warm-ivory", name: "Warm Ivory", bgClass: "bg-[#FAF9F5] border-stone-300", desc: "Editorial Off-White" },
    { id: "light-gray", name: "Light Gray", bgClass: "bg-[#F8FAFC] border-slate-300", desc: "Modern Minimal" },
  ];

  return (
    <div className="resume-actions-bar bg-card/95 backdrop-blur-md border border-border p-3.5 rounded-[14px] mb-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className={`rounded text-xs text-muted-foreground hover:text-ink flex items-center ${focusRing} gap-1 transition-colors`}
          aria-label="Back to Portfolio Home"
        >
          <ArrowLeft className="size-3.5" />
          <span>Home</span>
        </Link>

        <span className="text-ink/20">|</span>

        <Link
          href="/recruiter"
          className={`rounded text-xs text-muted-foreground hover:text-ink flex items-center ${focusRing} gap-1.5 transition-colors`}
        >
          <span>Recruiter Fast Track</span>
        </Link>

        {/* ATS Background Theme Selector */}
        {onThemeChange && (
          <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-border">
            <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1 mr-1">
              <Palette className="size-3 text-primary" />
              <span>Theme:</span>
            </span>
            <div className="flex items-center rounded-lg bg-muted p-0.5 border border-border">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onThemeChange(t.id)}
                  title={`${t.name} - ${t.desc}`}
                  aria-label={`Switch to ${t.name} background theme`}
                  aria-pressed={currentTheme === t.id}
                  type="button"
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ${focusRing} ${
                    currentTheme === t.id
                      ? "bg-white text-slate-900 font-semibold shadow-sm"
                      : "text-body hover:text-ink hover:bg-muted"
                  }`}
                >
                  <span className={`size-2.5 rounded-full border border-black/20 ${t.bgClass}`} />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={handleCopySummary}
          type="button"
          className={`px-3 py-1.5 rounded-[10px] border border-border bg-muted hover:border-primary/50 hover:text-ink text-xs text-body font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${focusRing}`}
        >
          {copied ? <Check className="size-3.5 text-[var(--accent-lab)]" /> : <Copy className="size-3.5" />}
          <span>{copied ? "Copied!" : "Copy Summary"}</span>
        </button>

        <button
          onClick={handlePrint}
          type="button"
          className={`px-3 py-1.5 rounded-[10px] border border-border bg-muted hover:border-primary/50 hover:text-ink text-xs text-body font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${focusRing}`}
        >
          <Printer className="size-3.5" />
          <span>Print / Save PDF</span>
        </button>

        <a
          href="/resume.pdf"
          download="Durgesh_Dutt_Sinha_Resume.pdf"
          className={`${btnPrimary} h-8 px-4 text-xs`}
        >
          <Download className="size-3.5" />
          <span>Official PDF</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-white/20 border border-white/30">
            BETA
          </span>
        </a>
      </div>
    </div>
  );
}
