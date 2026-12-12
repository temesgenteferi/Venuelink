"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Walkthrough.module.css";

type Step = { id: string; label: string };

/**
 * Highlights the step whose card is in the middle of the viewport.
 * "list" is the desktop rail beside the cards; "bar" is the sticky slider that
 * stays at the top of the section on smaller screens.
 */
export function StepNav({ steps, variant = "list" }: { steps: Step[]; variant?: "list" | "bar" }) {
  const [active, setActive] = useState(steps[0]?.id);
  const barRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const s of steps) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [steps]);

  // Keep the active step in view inside the slider, without moving the page.
  useEffect(() => {
    if (variant !== "bar") return;
    const bar = barRef.current;
    const item = bar?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!bar || !item) return;
    const left = item.offsetLeft - (bar.clientWidth - item.offsetWidth) / 2;
    bar.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [active, variant]);

  if (variant === "bar") {
    const index = Math.max(0, steps.findIndex((s) => s.id === active));
    return (
      <nav className={styles.bar} aria-label="Steps">
        <ol ref={barRef} className={styles.barList}>
          {steps.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={styles.barItem} aria-current={active === s.id ? "step" : undefined}>
                <span className={styles.barNum}>{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ol>
        <span className={styles.barTrack} aria-hidden="true">
          <span className={styles.barFill} style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
        </span>
      </nav>
    );
  }

  return (
    <ol className={styles.nav}>
      {steps.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} aria-current={active === s.id ? "step" : undefined}>
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
