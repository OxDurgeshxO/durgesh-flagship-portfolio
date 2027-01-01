import React from "react";
import { ShieldCheck, Lock, EyeOff } from "lucide-react";

export default function PrivacyNotice() {
  return (
    <div className="glass rounded-[10px] p-4 border border-primary/30 bg-primary/10 mb-8 text-xs text-body flex items-start gap-3">
      <ShieldCheck className="size-5 text-[var(--accent-lab)] shrink-0 mt-0.5" />
      <div>
        <div className="font-semibold text-ink mb-0.5 flex items-center gap-2">
          <span>Privacy in this lab</span>
          <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[var(--accent-lab-bg)] text-[var(--accent-lab)] border border-[var(--accent-lab-border)]">
            Browser only
          </span>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          These demos run in your browser. Text you paste is not sent to a server or saved, and the page never asks for your camera or microphone.
        </p>
      </div>
    </div>
  );
}
