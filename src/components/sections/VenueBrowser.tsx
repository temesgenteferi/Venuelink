"use client";

import { useState } from "react";
import { VenueCard } from "@/components/ui/VenueCard";
import { venueFilters, venues } from "@/lib/content";
import styles from "./VenueBrowser.module.css";

export function VenueBrowser() {
  const [filter, setFilter] = useState(venueFilters[0]);
  const shown = filter === venueFilters[0] ? venues : venues.filter((v) => v.tags.includes(filter));

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filter venues by event type">
        {venueFilters.map((f) => (
          <button
            key={f}
            type="button"
            className={styles.filter}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p className={styles.count} aria-live="polite">
        {shown.length === 1 ? "1 venue" : `${shown.length} venues`}
      </p>
      <ul className={styles.grid}>
        {shown.map((venue) => (
          <li key={venue.slug}>
            <VenueCard venue={venue} />
          </li>
        ))}
      </ul>
    </div>
  );
}
