"use client";

import { Play, RotateCcw } from "lucide-react";
import { animate } from "motion/mini";
import { useEffect, useRef, useState } from "react";

export function TraceReplayPreview() {
  const [replayed, setReplayed] = useState(false);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!replayed || !path.current) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const playback = animate(path.current, { strokeDashoffset: [1, 0] }, { duration: 0.45, ease: "easeOut" });
    const cancel = () => playback.cancel();
    preference.addEventListener("change", cancel);
    return () => {
      preference.removeEventListener("change", cancel);
      cancel();
    };
  }, [replayed]);

  const Icon = replayed ? RotateCcw : Play;

  return (
    <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-sm border border-tag-line bg-canvas/75 px-3 py-2.5">
      <svg viewBox="0 0 110 30" width="100" height="28" className="shrink-0 text-metadata" aria-hidden="true">
        <path d="M14 15H96" stroke="currentColor" strokeOpacity=".55" fill="none" />
        {replayed && (
          <path ref={path} d="M14 15H96" pathLength="1" strokeDasharray="1" strokeDashoffset="0"
            stroke="var(--status)" strokeWidth="2" fill="none" />
        )}
        <circle cx="14" cy="15" r="4" fill="var(--canvas)" stroke="currentColor" />
        <circle cx="55" cy="15" r="4" fill="var(--canvas)" stroke="currentColor" />
        <circle cx="96" cy="15" r="5" fill={replayed ? "var(--status)" : "var(--trace-failed)"} />
      </svg>
      <p className="font-mono text-xs leading-relaxed text-secondary" role="status">
        {replayed ? "Replay passed · ₹55,000" : "Run failed · ₹75,000 pick · ₹60,000 limit"}
      </p>
      <button
        type="button"
        onClick={() => setReplayed((value) => !value)}
        className="col-span-2 inline-flex min-h-8 w-fit items-center gap-2 rounded-sm border border-tag-line px-2 py-1 font-mono text-xs text-foreground hover:bg-surface"
      >
        <Icon size={12} strokeWidth={1.6} aria-hidden="true" />
        {replayed ? "Reset demo" : "Replay with both fixes"}
      </button>
    </div>
  );
}
