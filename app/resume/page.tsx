import React from "react";
import { Metadata } from "next";
import ResumeView from "@/components/resume/ResumeView";
import PageBackdrop from '@/components/redesign/PageBackdrop'
import "@/styles/resume.css";

export const metadata: Metadata = {
  title: "Résumé | Durgesh Dutt Sinha, AI/ML Engineer",
  alternates: {
    canonical: "/resume",
  },
  description:
    "Résumé of Durgesh Dutt Sinha, MCA (AI & Machine Learning) student in Pune graduating in 2027, looking for AI/ML internships. Python, PyTorch, scikit-learn, FastAPI, React.",
  openGraph: {
    title: "Resume | Durgesh Dutt Sinha",
    description: "One-page resume with live demo links and a PDF download.",
    url: "/resume",
    siteName: "Durgesh Dutt Sinha Portfolio",
    images: [{ url: "/images/og/resume.png", width: 2400, height: 1260, alt: "Resume of Durgesh Dutt Sinha" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Durgesh Dutt Sinha",
    description: "One-page resume with live demo links and a PDF download.",
    images: ["/images/og/resume.png"],
  },
};

export default function ResumePage() {
  return (
    <main id="main-content" className="relative isolate min-h-screen bg-transparent py-8 px-4 sm:px-6 lg:px-8 selection:bg-primary/30">
      <PageBackdrop />
      <ResumeView />
    </main>
  );
}
