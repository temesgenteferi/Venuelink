import styles from "./StatusPill.module.css";

export type PillTone = "info" | "confirmed" | "waiting" | "tag";

type StatusPillProps = { tone?: PillTone; children: string; className?: string };

/** State of a request, quote or booking. The word carries the meaning, colour supports it. */
export function StatusPill({ tone = "tag", children, className }: StatusPillProps) {
  return <span className={[styles.pill, styles[tone], className].filter(Boolean).join(" ")}>{children}</span>;
}
