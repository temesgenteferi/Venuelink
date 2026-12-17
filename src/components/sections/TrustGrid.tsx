import Image from "next/image";
import type { ReactNode } from "react";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import type { Point } from "@/lib/content";
import styles from "./TrustGrid.module.css";

type PhotoListProps = {
  id: string;
  label: string;
  lead?: string;
  accent: string;
  tail?: string;
  intro?: string;
  items: Point[];
  image: { src: string; alt: string; position?: string };
  /** A product moment laid over the photo. */
  overlay?: ReactNode;
  /** Where the product moment sits: bottom (default) or top, to keep it off the people in the photo. */
  overlayAt?: "top" | "bottom";
  /** Put the photo on the right. */
  flip?: boolean;
};

/** One photo, optionally with a product moment on it, beside a numbered list of points. */
export function PhotoList({ id, label, lead, accent, tail, intro, items, image, overlay, overlayAt = "bottom", flip = false }: PhotoListProps) {
  return (
    <section data-ground="light" className={styles.section} aria-labelledby={id}>
      <div className={`container ${styles.grid} ${flip ? styles.flip : ""}`}>
        <figure className={styles.media}>
          <div className={styles.frame}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            className={styles.photo}
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          </div>
          {overlay ? (
            <div className={`${styles.reason} ${overlayAt === "top" ? styles.reasonTop : ""}`} aria-hidden="true">
              {overlay}
            </div>
          ) : null}
        </figure>

        <div className={styles.copy}>
          <DotLabel>{label}</DotLabel>
          <Headline id={id} lead={lead} accent={accent} tail={tail} />
          {intro ? <p className={styles.intro}>{intro}</p> : null}
          <ol className={styles.list}>
            {items.map((p, i) => (
              <li key={p.title}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Assist explaining why a venue is on the shortlist. */
export function ReasonCard({ title = "Why Assist Suggested This", reasons = ["Saturday, 14 Nov 2026 is open", "Seats 180, your guest count", "Within your budget"], action = "Remove From Shortlist" }: { title?: string; reasons?: string[]; action?: string }) {
  return (
    <>
      <span className={styles.eyebrow}>
        <span className={styles.dot} />
        {title}
      </span>
      <ul>
        {reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      {action ? <span className={styles.action}>{action}</span> : null}
    </>
  );
}
