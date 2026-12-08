import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./SectionHead.module.css";

type SectionHeadProps = {
  id: string;
  label: string;
  lead?: string;
  accent: string;
  tail?: string;
  intro?: string;
  live?: boolean;
};

/** Dot label and headline on the left, an optional intro on the right. */
export function SectionHead({ id, label, lead, accent, tail, intro, live }: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <div className={styles.titleCol}>
        <DotLabel live={live}>{label}</DotLabel>
        <Headline id={id} size="heading-1" lead={lead} accent={accent} tail={tail} />
      </div>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </div>
  );
}
