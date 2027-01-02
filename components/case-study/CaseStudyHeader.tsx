"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Calendar, UserCheck, Clock, Briefcase } from "lucide-react";
import { CaseStudy } from "@/lib/case-studies";
import ProjectShot from "@/components/redesign/ProjectShot";
import { btnGhost, btnOutline, chip, btnPrimary, eyebrow, PulseDot } from "@/components/redesign/ui";

interface Props {
  caseStudy: CaseStudy;
}

const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] as const },
});

export default function CaseStudyHeader({ caseStudy }: Props) {
  return (
    <header className="mb-12 pb-10 pt-4">
      <motion.nav {...rise(0)} aria-label="Case study navigation" className="mb-8 flex items-center justify-between gap-4">
        <Link href="/#projects" className={`${btnGhost} group -ml-3 font-mono text-xs`}>
          <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>
        <Link href="/recruiter" className={`${btnGhost} font-mono text-xs`}>
          <Briefcase aria-hidden className="size-3.5 text-primary" />
          For recruiters
        </Link>
      </motion.nav>

      <motion.div {...rise(1)} className="mb-5 flex flex-wrap items-center gap-2.5">
        <span className={eyebrow}>
          <PulseDot />
          {caseStudy.category} · {caseStudy.badge}
        </span>
        <span className={chip}>
          <Clock aria-hidden className="size-3 text-primary" />
          ~5 min technical read
        </span>
      </motion.div>

      <motion.h1 {...rise(2)} className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
        {caseStudy.title}
      </motion.h1>

      <motion.p {...rise(3)} className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-body md:text-xl">
        {caseStudy.tagline}
      </motion.p>

      <motion.dl {...rise(4)} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <UserCheck aria-hidden className="size-3.5 text-primary" />
          <dt>Role:</dt>
          <dd className="text-ink">{caseStudy.role}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar aria-hidden className="size-3.5 text-primary" />
          <dt>Timeline:</dt>
          <dd className="text-ink">{caseStudy.timeline}</dd>
        </div>
      </motion.dl>

      <motion.div {...rise(5)} className="mt-8 flex flex-wrap items-center gap-3">
        {caseStudy.demoUrl && (
          <a href={caseStudy.demoUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
            <ExternalLink aria-hidden className="size-4" />
            Open the live demo
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
        <a href={caseStudy.githubUrl} target="_blank" rel="noopener noreferrer" className={btnOutline}>
          <Github aria-hidden className="size-4 text-primary" />
          Read the code
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </motion.div>

      <ProjectShot slug={caseStudy.slug} title={caseStudy.title} eager className="mt-10" />
    </header>
  );
}
