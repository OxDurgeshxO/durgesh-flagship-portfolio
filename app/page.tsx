import type { Metadata } from 'next'
import { fetchGitHubProfile, fetchGitHubRepos, GitHubRepo } from '@/lib/github'
import Navbar from '@/components/sections/Navbar'
import HeroV2 from '@/components/redesign/HeroV2'
import { PortfolioShell } from '@/components/PortfolioShell'
import ProofStrip from '@/components/sections/ProofStrip'
import AboutSection from '@/components/sections/AboutSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import EducationSection from '@/components/sections/EducationSection'
import FeaturedProjectsSection from '@/components/sections/FeaturedProjectsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}


export default async function Home() {
  let profile = null
  let repos: GitHubRepo[] = []

  try {
    profile = await fetchGitHubProfile()
    repos = await fetchGitHubRepos()
  } catch {
    console.warn('GitHub API unavailable - using fallback data')
  }

  return (
    <PortfolioShell>
      {/* Skip link now lives in app/layout.tsx so every route gets one. */}
      <main id="main-content" className="relative min-h-screen overflow-x-hidden">
        <Navbar />
        <HeroV2 />
        <ProofStrip />

        {/* Static CSS backdrop from About through the footer. Theme tokens only: no media, no WebGL. */}
        <div className="relative bg-[var(--bg-primary)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_30rem_at_50%_30rem,rgb(var(--gradient-start-rgb)/0.10),transparent_70%),radial-gradient(ellipse_70%_60rem_at_50%_100%,rgb(var(--gradient-end-rgb)/0.08),transparent_70%)]"
          />
          <div className="relative z-10">
            <AboutSection profile={profile} />
            <ExperienceSection />
            <EducationSection />
            <FeaturedProjectsSection />
            <ProjectsSection repos={repos} />
            <ContactSection />
            <Footer />
          </div>
        </div>
      </main>
    </PortfolioShell>
  )
}