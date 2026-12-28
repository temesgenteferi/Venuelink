import Image from "next/image";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import { StatusPill, type PillTone } from "@/components/ui/StatusPill";
import styles from "./Showcase.module.css";

const rows: { venue: string; city: string; guests: string; why: string; status: string; tone: PillTone }[] = [
  { venue: "Harbor Hall", city: "Lisbon", guests: "180 seated", why: "Date open, seats 180, within budget", status: "Quote Received", tone: "info" },
  { venue: "The Foundry Stage", city: "Berlin", guests: "400 seated", why: "Main stage, daylight, date open", status: "Requested", tone: "tag" },
  { venue: "Riverside Library Rooms", city: "London", guests: "120 seated", why: "Stage for talks, over guest count", status: "Not Sent", tone: "waiting" },
  { venue: "The Glasshouse", city: "Amsterdam", guests: "90 seated", why: "Daylight, smaller than your list", status: "Not Sent", tone: "waiting" },
];

/** Light section: the product itself, set over photography, the product itself over photography. */
export function Showcase() {
  return (
    <section data-ground="light" className={styles.section} aria-labelledby="showcase-title">
      <div className="container">
        <div className={styles.head}>
          <DotLabel>The Shortlist</DotLabel>
          <Headline id="showcase-title" lead="Describe It Once, and the Shortlist" accent="Fills Itself In" />
        </div>
      </div>

      <figure className={`wide ${styles.frame}`}>
          <div className={styles.picture}>
            <Image
              src="/images/people/producer-long-table.webp"
              alt="An event producer at a long table, thinking over his shortlist"
              fill
              sizes="(max-width: 1440px) 100vw, 1328px"
              className={styles.photo}
            />
          </div>
          <div className={styles.panel} data-theme="light">
            <div className={styles.panelHead}>
              <div>
                <span className={styles.eyebrow}>Product Launch · Saturday, 14 Nov 2026</span>
                <span className={styles.panelTitle}>Your Shortlist</span>
              </div>
              <span className={styles.assist}>
                <span className={styles.dot} />
                Matched by Assist
              </span>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Venue</th>
                  <th scope="col">Why It Fits</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.venue}>
                    <td>
                      <span className={styles.venue}>{r.venue}</span>
                      <span className={styles.sub}>
                        {r.city} · {r.guests}
                      </span>
                    </td>
                    <td className={styles.why}>{r.why}</td>
                    <td>
                      <StatusPill tone={r.tone}>{r.status}</StatusPill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </figure>

    </section>
  );
}
