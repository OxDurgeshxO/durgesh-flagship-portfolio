import React from "react";
import Link from "next/link";
import { ExternalLink, Github, ArrowRight, Trophy, Activity, ShoppingBag } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cardLift, focusRing, iconBtn, Reveal, SectionHeading } from "@/components/redesign/ui";

const MORE = [
  { href: "/work/jarvis-realtime-assistant", title: "jarvis-realtime-assistant", sub: "Voice AI • Whisper, Gemini & Edge-TTS Pipeline" },
  { href: "/work/cnn-streamlit", title: "CNN-STREAMLIT Suite", sub: "Deep Learning • TensorFlow/Keras Multiclass Vision Engine" },
];

export default function RecruiterProjects() {
  const projects = [
    { ...CASE_STUDIES.roleradar, icon: Trophy },
    { ...CASE_STUDIES.fittrack, icon: Activity },
    { ...CASE_STUDIES["marketmatch-ai"], icon: ShoppingBag },
  ];

  return (
    <section aria-labelledby="recruiter-projects" className="mb-16">
      <SectionHeading
        id="recruiter-projects"
        kicker="Selected work"
        title="Top 3 Flagship Engineering Showcases"
        sub="Selected platforms with full architecture specs, tradeoffs, and verified metrics"
      />

      <div className="space-y-5">
        {projects.map((proj, i) => {
          const Icon = proj.icon;
          return (
            <Reveal key={proj.slug} delay={i * 0.06} className={`${cardLift} p-6 md:p-7`}>
              <div className="mb-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-muted" style={{ color: proj.accent }}>
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink">{proj.title}</h3>
                    <span className="font-mono text-xs text-primary">
                      {proj.category} • {proj.badge}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/work/${proj.slug}`}
                    className={`group inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 ${focusRing}`}
                  >
                    Read Full Case Study
                    <ArrowRight aria-hidden className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  {proj.demoUrl && (
                    <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label={`Launch ${proj.title} live app (opens in a new tab)`}>
                      <ExternalLink aria-hidden className="size-3.5" />
                    </a>
                  )}
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label={`${proj.title} GitHub repository (opens in a new tab)`}>
                    <Github aria-hidden className="size-3.5" />
                  </a>
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-body">{proj.overview}</p>

              <dl className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {proj.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg border border-border bg-[var(--bg-primary)]/50 p-2.5">
                    <dt className="font-mono text-[10px] uppercase text-muted-foreground">{m.label}</dt>
                    <dd className="text-sm font-bold text-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                {proj.technologies.slice(0, 5).map((t) => (
                  <li key={t.name} className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[10px] text-body">
                    {t.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
        {MORE.map((m) => (
          <Link key={m.href} href={m.href} className={`${cardLift} group flex items-center justify-between p-4 ${focusRing}`}>
            <div>
              <div className="text-sm font-bold text-ink transition-colors group-hover:text-primary">{m.title}</div>
              <div className="text-xs text-muted-foreground">{m.sub}</div>
            </div>
            <ArrowRight aria-hidden className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ))}
      </div>
    </section>
  );
}
