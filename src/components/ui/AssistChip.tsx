import styles from "./AssistChip.module.css";

type AssistChipProps = {
  /** Names what Assist did, e.g. "Matched to Your Date and Budget". */
  title: string;
  /** The evidence: venue, match, guests. */
  meta: string;
  float?: boolean;
  className?: string;
};

export function AssistChip({ title, meta, float = false, className }: AssistChipProps) {
  return (
    <div className={[styles.chip, float && styles.float, className].filter(Boolean).join(" ")}>
      <span className={styles.eyebrow}>Assist</span>
      <span className={styles.title}>{title}</span>
      <span className={styles.meta}>{meta}</span>
    </div>
  );
}
