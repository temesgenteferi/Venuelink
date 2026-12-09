import { AssistChip } from "@/components/ui/AssistChip";
import { Headline } from "@/components/ui/Headline";
import { QuoteCard } from "@/components/ui/QuoteCard";
import { StatusPill } from "@/components/ui/StatusPill";
import { statementPoints } from "@/lib/content";
import styles from "./Statement.module.css";

/** Night Ink band after the hero: one centred statement, product moments around it, three plain points below. */
export function Statement() {
  return (
    <section data-theme="dark" data-ground="dark" className={styles.section} aria-labelledby="statement-title">
      <div className={`container ${styles.stage}`}>
        <Headline
          id="statement-title"
          size="display-l"
          lead="Assist Does the Searching. You Make the"
          accent="Call."
          className={styles.title}
        />

        <div className={styles.moments} aria-hidden="true">
          <AssistChip className={`${styles.m} ${styles.m1}`} title="Read Your Request" meta="Launch · 180 guests · Sat, 14 Nov 2026" />
          <div className={`${styles.m} ${styles.m2} ${styles.shortlist}`}>
            <span className={styles.eyebrow}>Shortlist</span>
            <ul>
              <li><span>Harbor Hall</span><StatusPill tone="info">Date Open</StatusPill></li>
              <li><span>The Foundry Stage</span><StatusPill tone="info">Date Open</StatusPill></li>
              <li><span>Riverside Library</span><StatusPill tone="waiting">Checking</StatusPill></li>
            </ul>
          </div>
          <QuoteCard className={`${styles.m} ${styles.m3}`} date="Saturday, 14 Nov 2026" team="Harbor Hall" status="Quote Received" />
          <div className={`${styles.m} ${styles.m4} ${styles.booking}`}>
            <span className={styles.bookingEyebrow}>
              <span className={styles.dot} />
              Booking Confirmed
            </span>
            <span className={styles.bookingTitle}>Harbor Hall, Lisbon</span>
            <span className={styles.bookingMeta}>Saturday, 14 Nov 2026 · 180 guests</span>
            <ul className={styles.parties}>
              <li>
                <span className={styles.avatar}>MR</span>
                <span className={styles.who}>
                  Maya Reyes
                  <span>Organizer</span>
                </span>
                <span className={styles.tick} />
              </li>
              <li>
                <span className={`${styles.avatar} ${styles.avatarVenue}`}>HH</span>
                <span className={styles.who}>
                  Harbor Hall Team
                  <span>Venue</span>
                </span>
                <span className={styles.tick} />
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ul className={`container ${styles.points}`}>
        {statementPoints.map((p) => (
          <li key={p.title} className={styles.point}>
            <h3 className={styles.pointTitle}>{p.title}</h3>
            <p className={styles.pointBody}>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
