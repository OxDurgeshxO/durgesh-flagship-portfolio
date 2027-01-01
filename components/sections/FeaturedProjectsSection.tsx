"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, BookOpen, X, CheckCircle2, Cpu, Layers, AlertTriangle, ScrollText } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { CASE_STUDIES, FLAGSHIP_ORDER, type ArtKind } from "@/lib/case-studies";
import ProjectArt from "@/components/redesign/ProjectArt";
import { btnOutline, btnPrimary, card, chip, homeSection, iconBtn, pill, SectionHeading } from "@/components/redesign/ui";

interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  badge: string;
  role: string;
  description: string;
  challenge: string;
  metrics: string;
  tags: string[];
  art: ArtKind;
  githubUrl: string;
  demoUrl?: string;
  architecture: string[];
  impact: string[];
  limitation: string;
}

// Only the filter names live here. The facts come from lib/case-studies.ts.
const FILTER: Record<(typeof FLAGSHIP_ORDER)[number], string> = {
  roleradar: "Full Stack",
  "jarvis-realtime-assistant": "Realtime AI",
  "marketmatch-ai": "Machine Learning",
  "cnn-streamlit": "Computer Vision",
  fittrack: "Full Stack",
};

const FEATURED_PROJECTS: FeaturedProject[] = FLAGSHIP_ORDER.map((slug) => {
  const c = CASE_STUDIES[slug];
  return {
    id: slug,
    title: `${c.title} — ${c.tagline}`,
    category: FILTER[slug],
    art: c.card.art,
    badge: c.badge,
    role: c.role,
    description: c.overview,
    challenge: c.problem,
    metrics: c.metrics.slice(0, 3).map((m) => `${m.label}: ${m.value}`).join(" · "),
    tags: c.technologies.map((t) => t.name),
    githubUrl: c.githubUrl,
    demoUrl: c.demoUrl,
    limitation: c.limitations[0],
    architecture: c.architecture.nodes.map((n) => `${n.name}: ${n.description}`),
    impact: c.resultsAndImpact,
  };
});

const CATEGORIES = ["All", "Full Stack", "Realtime AI", "Computer Vision", "Machine Learning"];

export default function FeaturedProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setTimeout(() => {
        const closeBtn = modalRef.current?.querySelector<HTMLElement>('button');
        closeBtn?.focus();
      }, 50);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus?.();
      previousFocusRef.current = null;
    }
  }, [selectedProject]);

  const handleKeyDownTrap = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !modalRef.current) return;
    const focusables = modalRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const filteredProjects =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section id="featured-projects" className={homeSection}>
      <SectionHeading
        large
        kicker="Flagship Creations"
        title="5 Featured Platforms"
        sub="Curated full-stack AI applications, realtime voice systems, and machine learning pipelines engineered with verified architecture, observable metrics, and production discipline."
      />

      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={activeCategory === cat}
            onClick={() => {
              setActiveCategory(cat);
              trackEvent("filter_category_click", { category: cat });
            }}
            className={`${pill(activeCategory === cat)} font-mono`}
          >
            {cat === "All" ? "All Flagship Platforms" : cat}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj, idx) => (
            <motion.article
              key={proj.id}
              layout="position"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`${card} grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10 lg:p-8`}
            >
              <div>
                <div className="rounded-[10px] border border-border bg-canvas p-2">
                  <ProjectArt kind={proj.art} />
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("project_view", { project_id: proj.id, url: proj.demoUrl! })}
                      className={btnPrimary}
                    >
                      <ExternalLink aria-hidden className="size-4" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("github_click", { project_id: proj.id, url: proj.githubUrl })}
                    className={btnOutline}
                  >
                    <Github aria-hidden className="size-4" />
                    Source Code
                  </a>
                  <Link href={`/work/${proj.id}`} className={`${btnOutline} sm:col-span-2`}>
                    <BookOpen aria-hidden className="size-4" />
                    Architecture Deep Dive
                    <span className="font-mono text-[11px] font-normal text-muted-foreground">/work</span>
                  </Link>
                  <button type="button" onClick={() => setSelectedProject(proj)} className={`${btnOutline} sm:col-span-2`}>
                    <ScrollText aria-hidden className="size-4" />
                    Quick Architecture Spec
                  </button>
                </div>
              </div>

              <div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="text-primary">{proj.badge}</span>
                  <span className="text-muted-foreground">{proj.category}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-balance text-ink md:text-3xl">{proj.title}</h3>
                <p className="mt-2 font-mono text-xs text-muted-foreground">Role: {proj.role}</p>
                <p className="mt-4 max-w-[65ch] text-pretty leading-relaxed text-body">{proj.description}</p>

                <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                  {[
                    ["Problem Solved", proj.challenge, "text-body"],
                    ["Measurable Result", proj.metrics, "font-mono text-xs leading-relaxed text-ink"],
                    ["Known Limitation", proj.limitation, "text-body"],
                  ].map(([label, text, tone]) => (
                    <div key={label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                      <dt className="flex items-center gap-1.5 font-mono text-xs leading-5 text-muted-foreground">
                        {label === "Known Limitation" && <AlertTriangle aria-hidden className="size-3.5 shrink-0 text-[var(--accent-warm)]" />}
                        {label}
                      </dt>
                      <dd className={tone}>{text}</dd>
                    </div>
                  ))}
                </dl>

                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <li key={tag} className={chip}>{tag}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Case Study Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[var(--overlay-scrim)] "
            />

            <motion.div
              ref={modalRef}
              onKeyDown={handleKeyDownTrap}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-3xl z-10 max-h-[90vh] overflow-y-auto rounded-[14px] border border-border-strong bg-card p-6 shadow-2xl shadow-black/40 sm:p-8 md:p-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close Case Study Modal"
                className={`${iconBtn} absolute right-5 top-5 size-10`}
              >
                <X className="size-5" />
              </button>

              <div className="mb-8 pr-12">
                <p className="mb-3 font-mono text-xs text-primary">Flagship Overview</p>
                <h3 id="modal-title" className="text-2xl sm:text-3xl mb-2 font-display font-bold tracking-tight text-ink">
                  {selectedProject.title}
                </h3>
                <p className="mb-1 font-mono text-xs text-body">
                  Role: {selectedProject.role}
                </p>
                <p className="text-muted-foreground text-xs font-mono">
                  Category: {selectedProject.category}
                </p>
              </div>

              {/* Problem Solved */}
              <div className="mb-5 rounded-[10px] border border-border p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-primary mb-2">
                  <Cpu aria-hidden className="size-4" />
                  Problem Solved
                </div>
                <p className="text-body text-sm leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>

              {/* Architecture Decisions */}
              <div className="mb-5 rounded-[10px] border border-border p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-primary mb-3">
                  <Layers aria-hidden className="size-4" />
                  System Architecture & Approach
                </div>
                <ul className="space-y-2">
                  {selectedProject.architecture.map((arch, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-body leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{arch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Measurable Results */}
              <div className="mb-5 rounded-[10px] border border-border p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-primary mb-3">
                  <CheckCircle2 aria-hidden className="size-4" />
                  Measurable Production Results
                </div>
                <ul className="space-y-2">
                  {selectedProject.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-body leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Known Limitation */}
              <div className="mb-6 rounded-[10px] border border-border p-5 text-xs text-body">
                <div className="flex items-center gap-1.5 mb-1 font-mono text-[var(--accent-warm)]">
                  <AlertTriangle className="size-3.5 text-[var(--accent-warm)]" /> Known Limitation
                </div>
                <p>{selectedProject.limitation}</p>
              </div>

              {/* Technology Tags */}
              <div className="mb-8">
                <div className="mb-2.5 font-mono text-xs text-muted-foreground">
                  Core Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className={chip}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions Footer */}
              <div className="pt-6 border-t border-border flex flex-wrap gap-4 items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">
                  Press ESC or click outside to dismiss
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={`/work/${selectedProject.id}`}
                    className={btnOutline}
                  >
                    <BookOpen className="size-3.5" />
                    Full Architecture Route
                  </Link>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnOutline}
                  >
                    <Github className="size-3.5" />
                    GitHub Source
                  </a>
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnPrimary}
                    >
                      <ExternalLink className="size-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}