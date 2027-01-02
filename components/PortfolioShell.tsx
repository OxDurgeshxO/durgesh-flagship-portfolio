"use client";

import React, { useState, useEffect, Component, ErrorInfo } from "react";
import dynamic from "next/dynamic";
import { Background } from "@/components/Background";
import { HydrationSlot } from "@/components/HydrationSlot";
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
  const [mounted, setMounted] = useState(false);
  const [perfMode, setPerfMode] = useState<PerformanceMode>("immersive");
  const [isDesktop, setIsDesktop] = useState(false);

  // The robot guide is for wider screens. On a phone it would sit on top of the text.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setMounted(true);
    setPerfMode(getSavedPerformanceMode());

    const handleModeChange = (e: Event) => {
      const customEvent = e as CustomEvent<PerformanceMode>;
      if (customEvent.detail) {
        setPerfMode(customEvent.detail);
      }
    };

    window.addEventListener("performance-mode-change", handleModeChange);
    return () => window.removeEventListener("performance-mode-change", handleModeChange);
  }, []);

  // The robot file is 465 KB. Fetch it on the first move, tap or key, or 5 seconds in, so it never competes with the first paint.
  const [robotReady, setRobotReady] = useState(false);
  useEffect(() => {
    const ready = () => setRobotReady(true);
    const timer = setTimeout(ready, 5000);
    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    events.forEach((name) => window.addEventListener(name, ready, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, ready));
    };
  }, []);

  const isLowBandwidth = perfMode === "low-bandwidth";

  return (
    <div className="relative w-full min-h-screen">
      {/* Background with zero pointer event interference */}
      <Background />

      {/* Robot guide: 3D on desktop; lightweight in low-bandwidth mode or if WebGL fails. Phones have the menu instead. */}
      {mounted && isDesktop && robotReady && (
        !isLowBandwidth ? (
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
        <HydrationSlot>{children}</HydrationSlot>
      </div>
    </div>
  );
}
