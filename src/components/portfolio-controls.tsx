"use client";

import { Check, Copy, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md text-secondary transition-colors duration-150 ease-out hover:bg-surface hover:text-foreground"
      onClick={() => {
        const root = document.documentElement;
        const theme = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = theme;
        try {
          localStorage.setItem("portfolio-theme", theme);
        } catch {
          // The selected theme still applies for this page when storage is disabled.
        }
      }}
    >
      <Moon size={16} strokeWidth={1.5} className="theme-moon" aria-hidden="true" />
      <Sun size={16} strokeWidth={1.5} className="theme-sun" aria-hidden="true" />
    </button>
  );
}

function selectAndCopy(value: string) {
  const input = document.createElement("textarea");
  const previousFocus = document.activeElement;
  input.value = value;
  input.readOnly = true;
  input.style.cssText = "position:fixed;left:-9999px;top:0;";
  document.body.append(input);
  try {
    input.select();
    input.setSelectionRange(0, value.length);
    return document.execCommand("copy");
  } finally {
    input.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

export function CopyEmail({ email, label = "Email" }: { email: string; label?: string }) {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  async function copy() {
    if (timer.current !== null) clearTimeout(timer.current);
    try {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        if (!selectAndCopy(email)) throw new Error("Clipboard unavailable");
      }
      setFeedback("Copied");
    } catch {
      setFeedback("Couldn’t copy email");
    }
    timer.current = setTimeout(() => setFeedback(""), 2000);
  }

  const CopyIndicator = feedback === "Copied" ? Check : Copy;

  return (
    <button
      type="button"
      className="group inline-grid min-h-8 cursor-pointer items-center text-left font-mono text-xs text-secondary transition-colors duration-150 ease-out hover:text-foreground sm:text-sm"
      onClick={copy}
      aria-label={`Copy ${label.toLowerCase()} address`}
    >
      <span className="col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap underline-offset-4 group-hover:underline">
        {feedback || label}
        <CopyIndicator size={14} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap pr-[17px]">Copied</span>
      <span role="status" className="sr-only">{feedback === "Copied" ? "Email copied to clipboard" : feedback}</span>
    </button>
  );
}
