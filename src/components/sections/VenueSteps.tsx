"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./VenueSteps.module.css";

type Step = { step: string; title: string; body: string };

type Props = {
  id?: string;
  label: string;
  lead?: string;
  accent: string;
  steps: Step[];
  moments: ReactNode[];
};

/**
 * How It Works for Venues: a step list with a progress line on the left (after the Sensei
 * board), and one large photo on the right with the active step's moment over it.
 * It moves on by itself; picking a step stops that.
 */
export function VenueStepsStage({ id, label, lead, accent, steps, moments }: Props) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), 5000);
    return () => window.clearTimeout(t);
  }, [active, auto, steps.length]);

  return (
    <section id={id} data-theme="light" data-ground="light" className={styles.light} aria-labelledby="vstage-title">
      <div className={`container ${styles.stageGrid}`}>
        <div className={styles.side}>
          <DotLabel live>{label}</DotLabel>
          <Headline id="vstage-title" size="heading-2" lead={lead} accent={accent} />
          <ol className={styles.list}>
            {steps.map((s, i) => (
              <li key={s.step} className={styles.item} data-active={i === active || undefined}>
                <button
                  type="button"
                  className={styles.itemButton}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                >
                  <span className={styles.itemTitle}>
                    <span className={styles.itemNum}>0{i + 1}</span>
                    {s.title}
                  </span>
                  <span className={styles.itemBody}>{s.body}</span>
                </button>
                <span className={styles.bar} aria-hidden="true">
                  {i === active ? <span key={`${active}-${auto}`} className={auto ? styles.fill : styles.fillStatic} /> : null}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <figure className={styles.stage}>
          <Image
            src="/images/people/organizer-glasses-meeting.webp"
            alt="A venue manager listening as an organizer describes the event"
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className={styles.photo}
          />
          <div className={styles.float} key={active}>
            {moments[active]}
          </div>
        </figure>
      </div>
    </section>
  );
}
