"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Phone, ArrowUpRight, Copy, Check, Clock } from "lucide-react";
import { OWNER } from "@/lib/data";
import { copyToClipboard } from "@/lib/clipboard";
import { card, cardLift, focusRing, Reveal } from "@/components/redesign/ui";

const tile = `${cardLift} group flex flex-col justify-between gap-4 p-4`;
const tileLabel = "font-mono text-[10px] uppercase text-muted-foreground";
const tileValue = "truncate text-sm font-semibold text-ink";
const copyBtn = `inline-flex size-7 items-center justify-center rounded-md border border-border bg-muted text-body transition-colors hover:border-primary/50 hover:text-ink ${focusRing}`;
const arrow = "size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary";

export default function RecruiterContact() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const CopyButton = ({ value, field, label }: { value: string; field: string; label: string }) => (
    <button type="button" onClick={() => handleCopy(value, field)} className={copyBtn} aria-label={label} title={label}>
      {copiedField === field ? <Check aria-hidden className="size-3.5 text-[var(--accent-lab)]" /> : <Copy aria-hidden className="size-3.5" />}
    </button>
  );

  return (
    <Reveal as="section" className={`${card} relative overflow-hidden p-6 md:p-8`}>
      {/* Soft token glow behind the heading. */}
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-48 w-2/3 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">Get in touch</p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">Initiate Interview or Connect Directly</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Direct verified contact channels for technical recruiters and engineering leaders.</p>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--accent-lab-border)] bg-[var(--accent-lab-bg)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent-lab)] md:self-auto">
          <Clock aria-hidden className="size-3.5" />
          <span>IST (UTC+5:30) &bull; US / EU Timezone Overlap</span>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        <li className={tile}>
          <div className="flex items-center justify-between text-primary">
            <Mail aria-hidden className="size-5" />
            <CopyButton value={OWNER.email} field="email" label="Copy email address" />
          </div>
          <a href={`mailto:${OWNER.email}`} className={`rounded-md ${focusRing}`}>
            <div className={tileLabel}>Email Address</div>
            <div className={`${tileValue} group-hover:text-primary`}>{OWNER.email}</div>
          </a>
        </li>

        <li>
          <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer" className={`${tile} h-full ${focusRing}`}>
            <div className="flex items-center justify-between text-[var(--accent-signal)]">
              <Linkedin aria-hidden className="size-5" />
              <ArrowUpRight aria-hidden className={arrow} />
            </div>
            <div>
              <div className={tileLabel}>LinkedIn Profile</div>
              <div className={tileValue}>durgesh-dutt-s-4ba74924b</div>
              <span className="sr-only">(opens in a new tab)</span>
            </div>
          </a>
        </li>

        <li>
          <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className={`${tile} h-full ${focusRing}`}>
            <div className="flex items-center justify-between text-primary">
              <Github aria-hidden className="size-5" />
              <ArrowUpRight aria-hidden className={arrow} />
            </div>
            <div>
              <div className={tileLabel}>GitHub Profile</div>
              <div className={tileValue}>@OxDurgeshxO</div>
              <span className="sr-only">(opens in a new tab)</span>
            </div>
          </a>
        </li>

        <li className={tile}>
          <div className="flex items-center justify-between text-[var(--accent-lab)]">
            <Phone aria-hidden className="size-5" />
            {OWNER.phone && <CopyButton value={OWNER.phone} field="phone" label="Copy phone number" />}
          </div>
          {OWNER.phone ? (
            <a href={`tel:${OWNER.phone}`} className={`rounded-md ${focusRing}`}>
              <div className={tileLabel}>Direct Phone</div>
              <div className={`${tileValue} group-hover:text-primary`}>{OWNER.phone}</div>
            </a>
          ) : (
            <div>
              <div className={tileLabel}>Direct Phone</div>
              <div className={tileValue}>Available via Email Request</div>
            </div>
          )}
        </li>
      </ul>
    </Reveal>
  );
}
