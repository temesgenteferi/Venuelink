"use client";

import { useEffect, useState } from "react";
import styles from "./Walkthrough.module.css";

type Step = { id: string; label: string };

/** Highlights the step whose card is in the middle of the viewport. */
export function StepNav({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(steps[0]?.id);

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
