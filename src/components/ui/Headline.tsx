import styles from "./Headline.module.css";

type HeadlineSize = "display-xl" | "display-l" | "heading-1" | "heading-2";

type HeadlineProps = {
  /** Text before the accent phrase. */
  lead?: string;
  /** The one italic phrase, set in Fluent Italic and accent-text. */
  accent: string;
  /** Text after the accent phrase. */
  tail?: string;
  as?: "h1" | "h2" | "h3";
  size?: HeadlineSize;
  className?: string;
  id?: string;
};

/**
 * A Title Case headline with exactly one italic accent phrase.
 * The brand allows one accent per headline, so the API takes one.
 */
export function Headline({ lead, accent, tail, as: Tag = "h2", size = "heading-1", className, id }: HeadlineProps) {
  return (
    <Tag id={id} className={[styles.headline, styles[size], className].filter(Boolean).join(" ")}>
      {lead ? `${lead} ` : null}
      <em className={styles.accent}>{accent}</em>
      {tail ? ` ${tail}` : null}
    </Tag>
  );
}
