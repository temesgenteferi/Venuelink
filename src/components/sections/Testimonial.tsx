import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DotLabel } from "@/components/ui/DotLabel";
import styles from "./Testimonial.module.css";

/** In Practice: one organizer's words, a portrait and the next step. */
export function Testimonial({ theme = "light" }: { theme?: "light" | "dark" }) {
  const titleId = `testimonial-title-${theme}`;
  return (
    <section data-theme={theme} className={`${styles.section} ${theme === "dark" ? styles.dark : ""}`} aria-labelledby={titleId}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <DotLabel live>In Practice</DotLabel>
          <h2 id={titleId} className={styles.srOnly}>
            What Organizers Say
          </h2>
          <blockquote className={styles.quote}>
            <p>
              “One request replaced a week of back-and-forth emails. I still made the final call on every venue, I just
              made it with everything in front of me.”
            </p>
            <footer className={styles.cite}>
              <span className={styles.name}>Maya Reyes</span>
              <span className={styles.role}>Event Lead, Northlight Events</span>
            </footer>
          </blockquote>
          <ul className={styles.facts}>
            <li>
              <span>Event</span>Product Launch
            </li>
            <li>
              <span>Guests</span>180
            </li>
            <li>
              <span>Venue</span>Harbor Hall
            </li>
          </ul>
          <div className={styles.actions}>
            <Button href="/assist#describe">Describe Your Event</Button>
            <Button href="/how-it-works" variant="outline">
              See How It Works
            </Button>
          </div>
        </div>

        <figure className={styles.media}>
          <Image
            src="/images/people/host-striped-smile.webp"
            alt="Maya Reyes, smiling in a meeting"
            fill
            sizes="(max-width: 900px) 100vw, 42vw"
            className={styles.photo}
          />
        </figure>
      </div>
    </section>
  );
}
