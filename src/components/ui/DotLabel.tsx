import styles from "./DotLabel.module.css";

type DotLabelProps = {
  children: string;
  /** Signal Green dot for live or Assist states. */
  live?: boolean;
  className?: string;
};

export function DotLabel({ children, live = false, className }: DotLabelProps) {
  return (
    <span className={[styles.label, live && styles.live, className].filter(Boolean).join(" ")}>{children}</span>
  );
}
