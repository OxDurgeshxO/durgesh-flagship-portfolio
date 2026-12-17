"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Gauge, Zap, Check } from "lucide-react";
import {
  PerformanceMode,
  getSavedPerformanceMode,
  savePerformanceMode,
} from "@/lib/performance";
import { card, focusRing } from "@/components/redesign/ui";

export default function PerformanceModeToggle() {
  const [mode, setMode] = useState<PerformanceMode>("immersive");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setMode(getSavedPerformanceMode());
  }, []);

  const handleSelect = (selected: PerformanceMode) => {
    setMode(selected);
    savePerformanceMode(selected);
  };

  const modes: {
    id: PerformanceMode;
    label: string;
    description: string;
    icon: typeof Sparkles;
    badge: string;
  }[] = [
    {
      id: "immersive",
      label: "Immersive 3D",
      description: "Full Three.js WebGL canvas (5,001 particles), 3D CyberBot, dynamic audio, and ambient glows.",
      icon: Sparkles,
      badge: "Full GPU",
    },
    {
      id: "balanced",
      label: "Balanced",
      description: "Optimized particle density (1,200), DPR clamped to 1.0, audio muted by default, battery saver.",
      icon: Gauge,
      badge: "Laptops & Tablets",
    },
    {
      id: "low-bandwidth",
      label: "Low-Bandwidth",
      description: "All 3D WebGL canvases unmounted. Zero audio overhead. Fast content-first layout with zero layout shift.",
      icon: Zap,
      badge: "Instant < 80 KB",
    },
  ];

  return (
    <section className={`${card} p-6 md:p-8`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="font-display text-xl md:text-2xl font-bold text-ink tracking-tight">
            Runtime Experience & Performance Selector
          </h2>
          <p className="text-xs text-muted-foreground">
            Control GPU acceleration and data usage across the entire portfolio in real time.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-primary w-fit">
          Active: {mode.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modes.map((m) => {
          const Icon = m.icon;
          const isActive = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelect(m.id)}
              className={`p-5 rounded-xl text-left border transition-[border-color,background-color,transform] duration-300 cursor-pointer relative ${focusRing} ${
                isActive
                  ? "bg-primary/10 border-primary shadow-lg shadow-black/20"
                  : "bg-muted/60 border-border hover:border-primary/50 motion-safe:hover:-translate-y-0.5"
              }`}
              aria-pressed={isActive}
            >
              {isActive && (
                <span aria-hidden className="absolute top-3 right-3 p-1 rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" />
                </span>
              )}
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                <span className="font-bold text-sm text-ink">{m.label}</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-primary mb-2 inline-block">
                {m.badge}
              </span>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {m.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
