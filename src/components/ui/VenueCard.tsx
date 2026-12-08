import type { Venue } from "@/lib/content";
import { StatusPill } from "./StatusPill";
import styles from "./VenueCard.module.css";

/** A venue listing. Photography slot shows a labelled placeholder until real images arrive. */
export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className={styles.card} aria-labelledby={`venue-${venue.slug}`}>
      <div className={styles.photo} role="img" aria-label={`${venue.name} photo placeholder`}>
        <span className={styles.photoLabel}>Venue Photography</span>
        <span className={styles.fit}>{venue.fit}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 id={`venue-${venue.slug}`} className={styles.name}>
            {venue.name}
          </h3>
          <span className={styles.city}>{venue.city}</span>
        </div>
        <p className={styles.kind}>{venue.kind}</p>
        <dl className={styles.capacity}>
          <div>
            <dt>Seated</dt>
            <dd>{venue.seated}</dd>
          </div>
          <div>
            <dt>Standing</dt>
            <dd>{venue.standing}</dd>
          </div>
        </dl>
        <ul className={styles.tags} aria-label="Good for">
          {venue.tags.map((tag) => (
            <li key={tag}>
              <StatusPill tone="tag">{tag}</StatusPill>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
