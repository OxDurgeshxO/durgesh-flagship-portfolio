"use client";

import React, { useState } from "react";
import ResumeHeader from "@/components/resume/ResumeHeader";
import ResumeSection from "@/components/resume/ResumeSection";
import ResumeActions, { ResumeTheme } from "@/components/resume/ResumeActions";
import { RESUME } from "@/lib/resume";

const smallLink = "inline-flex min-h-6 items-center hover:underline";

const Points = ({ items }: { items: string[] }) => (
  <ul className="list-disc ml-4 space-y-0.5 text-xs sm:text-[11.5px] text-slate-800 leading-tight mt-0.5">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function ResumeView() {
  const [theme, setTheme] = useState<ResumeTheme>("pure-white");

  const themeStyles: Record<
    ResumeTheme,
    {
      container: string;
      heading: string;
      body: string;
      subtext: string;
      border: string;
    }
  > = {
    "pure-white": {
      container: "bg-white border-slate-300 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]",
      heading: "text-slate-950",
      body: "text-slate-800",
      subtext: "text-slate-600",
      border: "border-slate-300",
    },
    "warm-ivory": {
      container: "bg-[#FAF8F5] border-[#E5E0D8] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]",
      heading: "text-stone-950",
      body: "text-stone-800",
      subtext: "text-stone-600",
      border: "border-stone-300",
    },
    "light-gray": {
      container: "bg-[#F8FAFC] border-slate-300 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]",
      heading: "text-slate-950",
      body: "text-slate-800",
      subtext: "text-slate-600",
      border: "border-slate-300",
    },
  };

  const current = themeStyles[theme];

  return (
    <div className="max-w-4xl mx-auto">
      <ResumeActions currentTheme={theme} onThemeChange={setTheme} />

      {/* Main Resume Sheet - Real Developer Data & ATS-Optimized 1-Page Format */}
      <article
        aria-label="Official Resume of Durgesh Dutt Sinha"
        className={`resume-container resume-page ${current.container} border rounded-xl p-5 sm:p-7 transition-colors duration-200 text-left font-sans antialiased`}
      >
        <ResumeHeader />

        <ResumeSection title="Summary">
          <p className="leading-snug text-xs sm:text-[12px] text-slate-800">{RESUME.summary}</p>
        </ResumeSection>

        <ResumeSection title="Education">
          {RESUME.education.map((e) => (
            <div key={e.what} className="text-xs sm:text-[11.5px] leading-tight">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                <h3 className="font-bold text-slate-950">
                  {e.what} <span className="font-medium text-slate-600">– {e.where}</span>
                </h3>
                <span className="font-medium text-slate-700 shrink-0">{e.when}</span>
              </div>
              {e.note && <div className="text-[11px] text-slate-600">{e.note}</div>}
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Technical Skills">
          <div className="space-y-0.5 text-xs sm:text-[11.5px] leading-tight">
            {RESUME.skills.map(([name, list]) => (
              <p key={name}>
                <span className="font-bold text-slate-950">{name}: </span>
                <span className="text-slate-800">{list}</span>
              </p>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Projects">
          {RESUME.projects.map((p) => (
            <div key={p.name} className="project-item avoid-break">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                <h3 className="font-bold text-xs sm:text-[12.5px] text-slate-950">{p.name}</h3>
                <div className="text-[11px] sm:text-xs text-blue-700 font-medium shrink-0 flex gap-4">
                  <a href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: code on GitHub`} className={smallLink}>GitHub</a>
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: live demo`} className={smallLink}>Live Demo</a>}
                </div>
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-slate-700 font-medium">
                <span className="font-semibold text-slate-900">Tech:</span> {p.tech}
              </div>
              <Points items={p.points} />
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Experience">
          {RESUME.experience.map((e) => (
            <div key={e.what} className="experience-item avoid-break">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                <h3 className="font-bold text-xs sm:text-[12.5px] text-slate-950">{e.what}</h3>
                <span className="text-[11px] sm:text-xs font-medium text-slate-700 shrink-0">{e.when}</span>
              </div>
              {e.points.length > 0 && <Points items={e.points} />}
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Certifications" className="mb-0">
          <p className="text-xs sm:text-[11.5px] leading-tight">{RESUME.certifications}</p>
        </ResumeSection>
      </article>
    </div>
  );
}
