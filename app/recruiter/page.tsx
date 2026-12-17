import React from "react";
import { Metadata } from "next";
import RecruiterHero from "@/components/recruiter/RecruiterHero";
import RecruiterSummary from "@/components/recruiter/RecruiterSummary";
import RecruiterProjects from "@/components/recruiter/RecruiterProjects";
import RecruiterSkills from "@/components/recruiter/RecruiterSkills";
import RecruiterContact from "@/components/recruiter/RecruiterContact";
import PageBackdrop from '@/components/redesign/PageBackdrop'

export const metadata: Metadata = {
  title: "Recruiter Fast-Track | Durgesh Dutt Sinha (AIML Engineer & Full-Stack Architect)",
  alternates: {
    canonical: "/recruiter",
  },
  description:
    "Fast, high-density candidate overview for recruiters and engineering hiring managers. 0 WebGL, verified production architectures, and ATS resume download.",
  openGraph: {
    title: "Recruiter Fast-Track | Durgesh Dutt Sinha",
    description: "Executive summary, technical stack, verified projects, and instant resume download.",
  },
};

export default function RecruiterPage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent text-ink py-16 px-4 sm:px-6 lg:px-8 selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <div className="max-w-5xl mx-auto">
        <RecruiterHero />
        <RecruiterSummary />
        <RecruiterProjects />
        <RecruiterSkills />
        <RecruiterContact />
      </div>
    </main>
  );
}
