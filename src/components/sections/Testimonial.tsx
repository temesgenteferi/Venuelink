import Image from "next/image";
import { DotLabel } from "@/components/ui/DotLabel";
import styles from "./Testimonial.module.css";

/** In Practice: one organizer's words, a portrait and the next step. */
export function Testimonial() {
  return (
    <section data-theme="light" data-ground="light" className={styles.section} aria-labelledby="testimonial-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <DotLabel live>In Practice</DotLabel>
          <h2 id="testimonial-title" className={styles.srOnly}>
            What Organizers Say
          </h2>
          <blockquote className={styles.quote}>
            <p>
              “One request replaced a week of back-and-forth emails. I still made the final call on every venue, I just
              made it with everything in front of me.”
            </p>
            <footer className={styles.cite}>
              <span className={styles.name}>Clara Lindqvist</span>
              <span className={styles.role}>Independent Event Planner</span>
            </footer>
          </blockquote>
        </div>

        <figure className={styles.media}>
          <Image
            src="/images/people/planner-sofa-laptop.webp"
            alt="Clara Lindqvist on a sofa with her laptop, smiling at the camera"
            fill
            sizes="(max-width: 900px) 100vw, 42vw"
            className={styles.photo}
          />
        </figure>
      </div>
    </section>
  );
}
