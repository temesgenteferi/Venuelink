import { StatusPill, type PillTone } from "./StatusPill";
import styles from "./QuoteCard.module.css";

type QuoteCardProps = {
  date: string;
  team: string;
  status: string;
  tone?: PillTone;
  className?: string;
};

/** Always light: it floats over photography. */
export function QuoteCard({ date, team, status, tone = "info", className }: QuoteCardProps) {
  return (
    <div data-theme="light" className={[styles.card, className].filter(Boolean).join(" ")}>
      <span className={styles.eyebrow}>Quote Request</span>
      <span className={styles.title}>{date}</span>
      <div className={styles.row}>
        <span>{team}</span>
        <StatusPill tone={tone}>{status}</StatusPill>
      </div>
    </div>
  );
}
