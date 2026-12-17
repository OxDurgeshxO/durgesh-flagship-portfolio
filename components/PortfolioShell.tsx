"use client";

import React, { useState, useEffect, useCallback, Component, ErrorInfo } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import { Background } from "@/components/Background";
import CommandPalette from "@/components/CommandPalette";
import AccessibilityPanel from "@/components/accessibility/AccessibilityPanel";
import { getSavedPerformanceMode, PerformanceMode } from "@/lib/performance";

type BoundaryProps = { children: React.ReactNode; fallback?: React.ReactNode };

class SafeCompanionBoundary extends Component<BoundaryProps, { hasError: boolean }> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("3D Companion failed to initialize, suppressing gracefully:", error?.message || error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

const RoamingCompanion3D = dynamic(
  () => import("@/components/companion/RoamingCompanion3D"),
  { ssr: false }
);

const CompanionLite = dynamic(() => import("@/components/companion/CompanionLite"), { ssr: false });

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [perfMode, setPerfMode] = useState<PerformanceMode>("immersive");
  const [isDesktop, setIsDesktop] = useState(false);

  // The 3D robot is desktop-only; phones get the lightweight guide and never load WebGL.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setMounted(true);
    const initialMode = getSavedPerformanceMode();
    setPerfMode(initialMode);
    if (initialMode === "low-bandwidth") {
      setIsLoading(false);
    }

    const handleModeChange = (e: Event) => {
      const customEvent = e as CustomEvent<PerformanceMode>;
      if (customEvent.detail) {
        setPerfMode(customEvent.detail);
      }
    };

    window.addEventListener("performance-mode-change", handleModeChange);
    return () => window.removeEventListener("performance-mode-change", handleModeChange);
  }, []);

  const handleComplete = useCallback(() => {
    setIsLoading(false);
    document.body.style.overflow = "";
  }, []);

  // Safety fallback: guaranteed to release screen after max 2.5 seconds no matter what
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 2500);
    return () => clearTimeout(safetyTimer);
  }, []);

  // Announce that the loading screen has handed the page over. Hero entrance
  // animations (Cyber Ronin background + staggered heading) are gated on this;
  // without it they would play behind the loading overlay and the visitor would
  // only ever see the final frame.
  useEffect(() => {
    if (isLoading) return;
    window.dispatchEvent(new Event("portfolio-ready"));
  }, [isLoading]);

  const isLowBandwidth = perfMode === "low-bandwidth";

  return (
    <div className="relative w-full min-h-screen">
      {/* Loading Screen Overlay - suppressed in low-bandwidth mode */}
      {mounted && !isLowBandwidth && (
        <div
          className={`fixed inset-0 z-[9999] transition-opacity duration-700 ${
            isLoading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <LoadingScreen onComplete={handleComplete} />
        </div>
      )}

      {/* Background with zero pointer event interference */}
      <Background />

      {/* Robot guide: 3D on desktop; lightweight on phones, in low-bandwidth mode, or if WebGL fails */}
      {mounted && !isLoading && (
        isDesktop && !isLowBandwidth ? (
          <SafeCompanionBoundary fallback={<CompanionLite />}>
            <RoamingCompanion3D />
          </SafeCompanionBoundary>
        ) : (
          <CompanionLite />
        )
      )}

      {/* Global Accessibility Control Panel (Alt + A) */}
      {mounted && <AccessibilityPanel />}

      {/* Global Futuristic Command Palette (Ctrl+K / Cmd+K) */}
      {mounted && <CommandPalette />}

      {/* Main interactive page content */}
      <div className="relative z-10 w-full pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
