import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  id?: string;
  labelledBy: string;
  theme?: "light" | "dark" | "indigo";
  /** Light sections that follow another light section drop their top padding. */
  flushTop?: boolean;
  children: ReactNode;
};

export function Section({ id, labelledBy, theme, flushTop = false, children }: SectionProps) {
  const band = theme === "dark" || theme === "indigo";
  return (
    <section
      id={id}
      data-theme={theme}
      aria-labelledby={labelledBy}
      className={[styles.section, band && styles.band, flushTop && styles.flushTop].filter(Boolean).join(" ")}
    >
      <div className="container">{children}</div>
    </section>
  );
}
