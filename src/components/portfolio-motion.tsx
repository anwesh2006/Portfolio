"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect, useRef, type ReactNode } from "react";

const entranceEase = [0.16, 1, 0.3, 1] as const;

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: ReturnType<typeof animate>[] = [];
    let stopObserving: (() => void) | undefined;

    function reveal(target: Element, delay: number) {
      animations.push(animate(
        target,
        { opacity: [0.65, 1], transform: ["translateY(12px)", "translateY(0px)"] },
        { duration: 0.4, delay, ease: [...entranceEase] },
      ));
    }

    function reset() {
      stopObserving?.();
      for (const animation of animations.splice(0)) animation.cancel();
    }

    if (!preference.matches) {
      element.querySelectorAll("[data-hero-reveal]").forEach((item, index) => reveal(item, index * 0.055));
      const cards = Array.from(element.querySelectorAll("[data-project-reveal]"));
      if (typeof IntersectionObserver !== "undefined") {
        stopObserving = inView(cards, (card) => reveal(card, 0.06 * cards.indexOf(card)), { amount: 0.18 });
      }
    }

    preference.addEventListener("change", reset);
    return () => {
      preference.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return <div id="top" ref={root} className="relative z-10">{children}</div>;
}

export function SpotlightCard({ children }: { children: ReactNode }) {
  return (
    <article
      className="project-row flex h-full flex-col rounded-md border border-line bg-surface/35 p-4 sm:p-5"
      onPointerMove={({ pointerType, currentTarget, clientX, clientY }) => {
        if (pointerType !== "mouse") return;
        const bounds = currentTarget.getBoundingClientRect();
        currentTarget.style.setProperty("--spot-x", `${clientX - bounds.left}px`);
        currentTarget.style.setProperty("--spot-y", `${clientY - bounds.top}px`);
      }}
    >
      {children}
    </article>
  );
}
