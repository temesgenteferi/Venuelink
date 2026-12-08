import styles from "./FramedPanel.module.css";

type FramedPanelProps = {
  step?: string;
  title: string;
  body?: string;
  /** All four corner ticks when the panel stands alone; two in grid rows. */
  standalone?: boolean;
  className?: string;
};

export function FramedPanel({ step, title, body, standalone = false, className }: FramedPanelProps) {
  return (
    <article className={[styles.panel, className].filter(Boolean).join(" ")}>
      <span aria-hidden="true" className={`${styles.tick} ${styles.tl}`} />
      <span aria-hidden="true" className={`${styles.tick} ${styles.tr}`} />
      {standalone ? (
        <>
          <span aria-hidden="true" className={`${styles.tick} ${styles.bl}`} />
          <span aria-hidden="true" className={`${styles.tick} ${styles.br}`} />
        </>
      ) : null}
      {step ? <span className={styles.step}>{step}</span> : null}
      <h3 className={styles.title}>{title}</h3>
      {body ? <p className={styles.body}>{body}</p> : null}
    </article>
  );
}
