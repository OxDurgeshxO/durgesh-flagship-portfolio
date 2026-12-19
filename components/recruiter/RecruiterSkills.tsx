import React from "react";
import { EDUCATION, CERTIFICATIONS } from "@/lib/data";
import { Award, GraduationCap } from "lucide-react";
import { card, Reveal, SectionHeading } from "@/components/redesign/ui";

const SKILL_CATEGORIES = [
  {
    name: "AI & Machine Learning Engineering",
    skills: ["Autonomous AI Agents", "LLM Pipelines & Prompt Engineering", "Deep Learning & CNNs", "Scikit-Learn (K-Means, GMM, DBSCAN)", "MediaPipe Computer Vision", "TensorFlow/Keras"],
  },
  {
    name: "Full-Stack & Systems Architecture",
    skills: ["Next.js 16 / 15 (App Router)", "React 19 / 18", "TypeScript 5.x", "Drizzle ORM & Prisma", "PostgreSQL (Neon)", "FastAPI & WebSockets", "Tailwind CSS"],
  },
  {
    name: "Cloud, DevOps & Tooling",
    skills: ["AWS Cloud Foundations", "Cloudflare Workers & Pages", "Docker & DevContainers", "Git / GitHub Actions CI", "REST & WebSocket APIs", "Vite & Turbopack"],
  },
];

const FELLOWSHIPS = [
  { name: "UNLOX® AI Program Fellow", sub: "Autonomous systems & end-to-end industry deployment pipelines" },
  { name: "Be10x AI Cohort Member", sub: "LLM agents, prompt chaining, and workflow optimization" },
];

const cardHead = "mb-4 flex items-center gap-2 border-b border-border pb-3";
const cardTitle = "font-mono text-xs font-bold uppercase tracking-wider text-ink";

export default function RecruiterSkills() {
  return (
    <section aria-labelledby="recruiter-skills" className="mb-16">
      <SectionHeading id="recruiter-skills" kicker="Stack" title="Technical Skills & Academic Foundation" />

      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILL_CATEGORIES.map((cat, i) => (
          <Reveal key={cat.name} delay={i * 0.06} className={`${card} p-5`}>
            <h3 className={`${cardHead} font-mono text-xs font-bold uppercase tracking-wider text-primary`}>{cat.name}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <li key={skill} className="rounded-lg border border-border bg-muted px-2.5 py-1 text-xs text-ink transition-colors hover:border-primary/50">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Reveal className={`${card} p-5`}>
          <div className={cardHead}>
            <GraduationCap aria-hidden className="size-4 text-primary" />
            <h3 className={cardTitle}>Education</h3>
          </div>
          <ul className="space-y-3 text-xs">
            {EDUCATION.map((edu) => (
              <li key={edu.degree} className="border-l-2 border-primary/50 pl-3">
                <div className="text-sm font-semibold text-ink">{edu.degree}</div>
                <div className="text-muted-foreground">
                  {edu.institution} • {edu.period}
                </div>
                <div className="mt-0.5 text-primary">{edu.grade}</div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.06} className={`${card} p-5`}>
          <div className={cardHead}>
            <Award aria-hidden className="size-4 text-secondary" />
            <h3 className={cardTitle}>Credentials &amp; Fellowships</h3>
          </div>
          <ul className="space-y-3 text-xs">
            {FELLOWSHIPS.map((f) => (
              <li key={f.name} className="border-l-2 border-secondary/50 pl-3">
                <div className="text-sm font-semibold text-ink">{f.name}</div>
                <div className="text-muted-foreground">{f.sub}</div>
              </li>
            ))}
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name} className="border-l-2 border-border-strong pl-3">
                <div className="text-sm font-semibold text-ink">{cert.name}</div>
                <div className="text-muted-foreground">{cert.issuer}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
