import { StatusPill } from "./StatusPill";
import styles from "./ExampleRequest.module.css";

const understood = ["Saturday, 14 Nov 2026", "180 Guests", "Product Launch", "Daylight", "Stage"];

/** A sample request and what Assist read from it. Illustration, not a form. */
export function ExampleRequest({ className }: { className?: string }) {
  return (
    <figure className={[styles.card, className].filter(Boolean).join(" ")}>
      <figcaption className={styles.eyebrow}>Your Request</figcaption>
      <blockquote className={styles.quote}>
        We are launching our spring collection on Saturday, 14 Nov 2026. About 180 guests, a short talk on a stage, then drinks.
        Somewhere with daylight, in Lisbon if possible.
      </blockquote>
      <div className={styles.read}>
        <span className={styles.readLabel}>Assist Understood</span>
        <ul className={styles.pills}>
          {understood.map((item) => (
            <li key={item}>
              <StatusPill tone="info">{item}</StatusPill>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
