"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  Trophy,
  Activity,
  ShoppingBag,
  Mic,
  Eye,
  BookOpen,
  X,
  CheckCircle2,
  Cpu,
  Layers,
  AlertTriangle,
  UserCheck,
} from "lucide-react";
import CardTilt3D from "@/components/3d/CardTilt3D";
import { trackEvent } from "@/lib/analytics";
import { CASE_STUDIES } from "@/lib/case-studies";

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
  accent: string;
  icon: typeof Sparkles;
  githubUrl: string;
  demoUrl?: string;
  architecture: string[];
  impact: string[];
  limitation: string;
}

// Only card styling and order live here. The facts come from lib/case-studies.ts.
const CARDS = [
  { slug: "roleradar", category: "Full Stack", icon: Trophy },
  { slug: "jarvis-realtime-assistant", category: "Realtime AI", icon: Mic },
  { slug: "marketmatch-ai", category: "Machine Learning", icon: ShoppingBag },
  { slug: "cnn-streamlit", category: "Computer Vision", icon: Eye },
  { slug: "fittrack", category: "Full Stack", icon: Activity },
];

const FEATURED_PROJECTS: FeaturedProject[] = CARDS.map(({ slug, category, icon }) => {
  const c = CASE_STUDIES[slug];
  return {
    id: slug,
    title: `${c.title} — ${c.tagline}`,
    category,
    icon,
    badge: c.badge,
    role: c.role,
    description: c.overview,
    challenge: c.problem,
    metrics: c.metrics.slice(0, 3).map((m) => `${m.label}: ${m.value}`).join(" · "),
    tags: c.technologies.map((t) => t.name),
    accent: c.accent,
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
    <section id="projects" className="section-padding max-w-7xl mx-auto relative z-10">
      <div id="featured-projects" className="-top-24 relative" />
      <motion.div
        initial={{ y: 15 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-xs font-mono text-secondary uppercase tracking-widest mb-4">
          <Sparkles className="size-3.5 text-secondary" /> Flagship Creations
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
          5 Featured <span className="gradient-text">Platforms</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] rounded mx-auto mb-4" />
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Curated full-stack AI applications, realtime voice systems, and machine learning pipelines engineered with verified architecture, observable metrics, and production discipline.
        </p>
      </motion.div>

      {/* Interactive Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                trackEvent("filter_category_click", { category: cat });
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-primary-foreground shadow-lg shadow-purple-500/25 border border-purple-400/50 scale-105"
                  : "glass text-body hover:text-ink hover:border-primary/40 border border-border/60"
              }`}
            >
              {cat === "All" ? "All Flagship Platforms" : cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj, idx) => {
            const Icon = proj.icon;
            return (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <CardTilt3D accentColor={proj.accent}>
                  <div className="glass rounded-2xl p-7 md:p-9 border border-border hover:border-primary/50 transition-all duration-300 relative overflow-hidden group shadow-xl shadow-purple-500/5">
                    {/* Top ambient glow line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 opacity-70 group-hover:opacity-100 transition-opacity"
                      style={{ background: `linear-gradient(90deg, transparent, ${proj.accent}, transparent)` }}
                    />

                    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-semibold uppercase tracking-wider"
                            style={{ backgroundColor: `${proj.accent}18`, color: proj.accent, border: `1px solid ${proj.accent}40` }}
                          >
                            <Icon className="size-3" />
                            {proj.badge}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">{proj.category}</span>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold text-ink mb-2 group-hover:text-secondary transition-colors">
                          {proj.title}
                        </h3>

                        <div className="flex items-center gap-2 text-xs font-mono text-primary mb-4">
                          <UserCheck className="size-3.5 text-primary shrink-0" />
                          <span>Role: {proj.role}</span>
                        </div>

                        <p className="text-body text-sm md:text-[14.5px] leading-relaxed mb-4">
                          {proj.description}
                        </p>

                        {/* Problem Solved */}
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-border/60 text-xs text-body mb-3 leading-relaxed">
                          <span className="font-semibold text-secondary font-mono uppercase text-[11px]">Problem Solved: </span>
                          {proj.challenge}
                        </div>

                        {/* Measurable Metric */}
                        <div className="rounded-xl border border-border/60 bg-muted/60 px-4 py-2.5 mb-3 inline-block font-mono text-xs text-body">
                          <span className="text-[var(--accent-lab)] font-semibold">Measurable Result:</span> {proj.metrics}
                        </div>

                        {/* Known Limitation Callout */}
                        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs mb-5">
                          <AlertTriangle className="size-3.5 text-[var(--accent-warm)] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold font-mono uppercase text-[11px]">Known Limitation: </span>
                            <span>{proj.limitation}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {proj.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-border bg-white/[0.04] px-3 py-1 text-xs font-mono text-body"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:items-end">
                        <Link
                          href={`/work/${proj.id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-primary/40 px-4 py-3 text-xs md:text-sm font-semibold text-primary transition-all cursor-pointer w-full sm:w-auto shadow-md shadow-black/10"
                        >
                          <BookOpen className="size-4 text-primary" />
                          Architecture Deep Dive
                          <span className="text-[11px] font-mono bg-purple-500/30 px-1.5 py-0.5 rounded text-primary ml-1">
                            /work
                          </span>
                        </Link>

                        <button
                          onClick={() => setSelectedProject(proj)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl glass hover:bg-accent border border-white/15 px-4 py-3 text-xs md:text-sm font-semibold text-ink transition-all cursor-pointer w-full sm:w-auto"
                        >
                          <Sparkles className="size-4 text-secondary" />
                          Quick Architecture Spec
                        </button>

                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent("github_click", { project_id: proj.id, url: proj.githubUrl })}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-white/20 border border-border px-5 py-3 text-xs md:text-sm font-semibold text-ink transition-all w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-white/50"
                        >
                          <Github className="size-4" />
                          Source Code
                        </a>

                        {proj.demoUrl && (
                          <a
                            href={proj.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent("project_view", { project_id: proj.id, url: proj.demoUrl })}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] px-5 py-3 text-xs md:text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 hover:opacity-90 transition-all w-full sm:w-auto cursor-pointer focus-visible:ring-2 focus-visible:ring-rose-400"
                          >
                            <ExternalLink className="size-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </CardTilt3D>
              </motion.div>
            );
          })}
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
              className="fixed inset-0 bg-[var(--overlay-scrim)] backdrop-blur-md"
            />

            <motion.div
              ref={modalRef}
              onKeyDown={handleKeyDownTrap}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-3xl glass border border-primary/40 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl shadow-black/20 max-h-[90vh] overflow-y-auto z-10 bg-[#0c0c14]/95"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
                style={{ background: `linear-gradient(90deg, transparent, ${selectedProject.accent}, transparent)` }}
              />

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close Case Study Modal"
                className="absolute top-5 right-5 w-10 h-10 rounded-full glass border border-border flex items-center justify-center text-muted-foreground hover:text-ink hover:border-border-strong transition-all cursor-pointer"
              >
                <X className="size-5" />
              </button>

              <div className="mb-8 pr-12">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-3"
                  style={{ backgroundColor: `${selectedProject.accent}20`, color: selectedProject.accent, border: `1px solid ${selectedProject.accent}40` }}
                >
                  <Sparkles className="size-3.5" />
                  Flagship Overview
                </div>
                <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-primary text-xs font-mono mb-1">
                  Role: {selectedProject.role}
                </p>
                <p className="text-muted-foreground text-xs font-mono">
                  Category: {selectedProject.category}
                </p>
              </div>

              {/* Problem Solved */}
              <div className="mb-5 p-5 rounded-2xl bg-white/[0.03] border border-border/60">
                <div className="flex items-center gap-2 text-secondary text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                  <Cpu className="size-4 text-secondary" />
                  Problem Solved
                </div>
                <p className="text-body text-sm leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>

              {/* Architecture Decisions */}
              <div className="mb-5 p-5 rounded-2xl bg-white/[0.03] border border-border/60">
                <div className="flex items-center gap-2 text-primary text-xs font-mono font-semibold uppercase tracking-wider mb-3">
                  <Layers className="size-4 text-primary" />
                  System Architecture & Approach
                </div>
                <ul className="space-y-2">
                  {selectedProject.architecture.map((arch, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-body leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                      <span>{arch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Measurable Results */}
              <div className="mb-5 p-5 rounded-2xl bg-white/[0.03] border border-border/60">
                <div className="flex items-center gap-2 text-[var(--accent-lab)] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
                  <CheckCircle2 className="size-4 text-[var(--accent-lab)]" />
                  Measurable Production Results
                </div>
                <ul className="space-y-2">
                  {selectedProject.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-body leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Known Limitation */}
              <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs">
                <div className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-[var(--accent-warm)] font-semibold mb-1">
                  <AlertTriangle className="size-3.5 text-[var(--accent-warm)]" /> Known Limitation
                </div>
                <p>{selectedProject.limitation}</p>
              </div>

              {/* Technology Tags */}
              <div className="mb-8">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2.5">
                  Core Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-muted border border-border text-ink"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 text-white text-xs font-semibold border border-primary/40 transition-all shadow-md shadow-black/20"
                  >
                    <BookOpen className="size-3.5" />
                    Full Architecture Route
                  </Link>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/15 text-ink text-xs font-semibold hover:border-purple-400 transition-all"
                  >
                    <Github className="size-3.5" />
                    GitHub Source
                  </a>
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-primary-foreground text-xs font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/25"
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