import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  id?: string;
  labelledBy: string;
  theme?: "light" | "dark" | "indigo";
  children: ReactNode;
};

export function Section({ id, labelledBy, theme, children }: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      data-ground={theme ?? "light"}
      aria-labelledby={labelledBy}
      className={styles.section}
    >
      <div className="container">{children}</div>
    </section>
  );
}
