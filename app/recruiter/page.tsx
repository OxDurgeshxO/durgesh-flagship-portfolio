import React from "react";
import { Metadata } from "next";
import RecruiterHero from "@/components/recruiter/RecruiterHero";
import RecruiterSummary from "@/components/recruiter/RecruiterSummary";
import RecruiterProjects from "@/components/recruiter/RecruiterProjects";
import RecruiterSkills from "@/components/recruiter/RecruiterSkills";
import RecruiterContact from "@/components/recruiter/RecruiterContact";
import PageBackdrop from '@/components/redesign/PageBackdrop'

export const metadata: Metadata = {
  title: "For recruiters | Durgesh Dutt Sinha, AI/ML Engineer",
  alternates: {
    canonical: "/recruiter",
  },
  description:
    "One page for recruiters: who Durgesh is, three projects with measured results, skills, education and a one-page résumé to download.",
  openGraph: {
    title: "Recruiter Fast-Track | Durgesh Dutt Sinha",
    description: "Who Durgesh is, three projects with measured results, skills and a one-page résumé.",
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
