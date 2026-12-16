import type { Venue } from "@/lib/content";
import { StatusPill } from "./StatusPill";
import styles from "./VenueCard.module.css";

/** A venue listing: photo with the reason Assist matched it, then name, place, capacity and tags. */
export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className={styles.card} aria-labelledby={`venue-${venue.slug}`}>
      <div className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as they are */}
        <img className={styles.image} src={venue.photo} alt={venue.alt} width={1200} height={900} loading="lazy" decoding="async" />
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
