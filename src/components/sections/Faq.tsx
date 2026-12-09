import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import { faqs } from "@/lib/content";
import styles from "./Faq.module.css";

/** Two columns: the headline holds still on the left, questions open on the right. */
export function Faq() {
  return (
    <section data-ground="light" className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <DotLabel>Questions</DotLabel>
          <Headline id="faq-title" lead="Your Questions," accent="Answered" tail="Up Front" />
        </div>
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <details key={f.q} className={styles.item} open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
