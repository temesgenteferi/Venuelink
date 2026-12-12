import type { ReactNode } from "react";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import { StepNav } from "./StepNav";
import styles from "./Walkthrough.module.css";

type Step = { step: string; title: string; body: string; who?: string };

type WalkthroughProps = {
  id?: string;
  label: string;
  lead?: string;
  accent: string;
  tail?: string;
  steps: Step[];
  /** One product moment per step, in the same order. */
  moments?: ReactNode[];
};

/** Sticky step list on the left, one card per step on the right. */
export function Walkthrough({ id, label, lead, accent, tail, steps, moments }: WalkthroughProps) {
  const navSteps = steps.map((s, i) => ({ id: `step-${i + 1}`, label: s.step.replace(/^\d+ /, "") }));
  return (
    <section id={id} data-ground="sunken" className={styles.section} aria-labelledby="walk-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <DotLabel>{label}</DotLabel>
          <Headline id="walk-title" size="heading-2" lead={lead} accent={accent} tail={tail} />
          <StepNav steps={navSteps} />
        </div>
        {/* Smaller screens: the same steps as a slider that sticks to the top while the cards scroll. */}
        <StepNav steps={navSteps} variant="bar" />
        <ol className={styles.cards}>
          {steps.map((s, i) => (
            <li key={s.step} id={`step-${i + 1}`} className={styles.card}>
              {moments?.[i] ? <div className={styles.moment}>{moments[i]}</div> : null}
              <p className={styles.text}>
                <span className={styles.step}>
                  {s.step}
                  {s.who ? ` · ${s.who}` : null}
                </span>
                <strong>{s.title}.</strong> {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
