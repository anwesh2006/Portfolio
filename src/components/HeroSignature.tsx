"use client";

import { GitFork, ScanLine, SearchCode, Terminal } from "lucide-react";
import { animate } from "motion/mini";
import { useEffect, useRef, useState } from "react";

const glyphs = [
  { Icon: GitFork, x: -71, y: -28, rotation: -18 },
  { Icon: ScanLine, x: -37, y: -44, rotation: 7 },
  { Icon: SearchCode, x: -2, y: -47, rotation: 16 },
] as const;

export function HeroSignature() {
  const particles = useRef<HTMLSpanElement>(null);
  const playback = useRef<ReturnType<typeof animate>[]>([]);
  const [staticPreview, setStaticPreview] = useState(false);

  function cancel() {
    for (const animation of playback.current.splice(0)) animation.cancel();
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", cancel);
    return () => {
      preference.removeEventListener("change", cancel);
      cancel();
    };
  }, []);

  function play(activated: boolean) {
    const stage = particles.current;
    if (!stage) return;
    const bounds = stage.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    const viewport = document.documentElement.clientWidth;
    const direction = center < 98 ? -1 : 1;
    const positions = glyphs.map(({ x, y, rotation }) => ({
      x: Math.max(20 - center, Math.min(viewport - center - 20, x * direction)),
      y,
      rotation: rotation * direction,
    }));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (activated) {
        positions.forEach(({ x, y }, index) => {
          const glyph = stage.children[index] as HTMLElement;
          glyph.style.setProperty("--glyph-x", `${x}px`);
          glyph.style.setProperty("--glyph-y", `${y}px`);
        });
        setStaticPreview((visible) => !visible);
      }
      return;
    }

    setStaticPreview(false);
    cancel();
    playback.current = positions.map(({ x, y, rotation }, index) => {
      const rest = "translate(0px, 0px) rotate(0deg) scale(.45)";
      const apex = `translate(${x * 1.07}px, ${y - 5}px) rotate(${rotation}deg) scale(1.06)`;
      const settled = `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(1)`;
      return animate(
        stage.children[index],
        { opacity: [0, 1, 1, 1, 0], transform: [rest, apex, settled, settled, rest] },
        { duration: 0.98, delay: index * 0.038, times: [0, 0.25, 0.42, 0.74, 1], ease: "easeInOut" },
      );
    });
  }

  return (
    <button
      type="button"
      aria-label="Play project icon animation"
      className="hero-signature inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-tag-line bg-surface font-mono text-status hover:border-status"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") play(false); }}
      onClick={() => play(true)}
      data-static-preview={staticPreview || undefined}
    >
      <Terminal size={19} strokeWidth={1.65} aria-hidden="true" />
      <span ref={particles} aria-hidden="true" className="hero-signature-glyphs">
        {glyphs.map(({ Icon }, index) => (
          <span key={index} className="hero-signature-glyph">
            <Icon size={14} strokeWidth={1.65} />
          </span>
        ))}
      </span>
    </button>
  );
}
