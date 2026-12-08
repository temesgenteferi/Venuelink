import type { ReactNode } from "react";
import { AssistChip } from "@/components/ui/AssistChip";
import { QuoteCard } from "@/components/ui/QuoteCard";
import { StatusPill } from "@/components/ui/StatusPill";
import styles from "./Walkthrough.module.css";

/** Product moments for the six-step organizer flow, one per step, built from system components. */
export const flowMoments: ReactNode[] = [
  <div key="describe" className={styles.request}>
    <span className={styles.eyebrow}>Your Request</span>
    <p>A product launch for 180 guests on Saturday, 14 Nov 2026. Somewhere with daylight and a stage, around €12,000.</p>
    <div className={styles.tags}>
      <StatusPill>180 Guests</StatusPill>
      <StatusPill>14 Nov 2026</StatusPill>
      <StatusPill>Daylight</StatusPill>
    </div>
  </div>,
  <AssistChip key="match" title="3 Venues Fit Your Brief" meta="Harbor Hall · The Foundry Stage · The Glasshouse" />,
  <ul key="request" className={styles.choose}>
    <li><span className={styles.boxOn} aria-hidden="true" />Harbor Hall</li>
    <li><span className={styles.boxOn} aria-hidden="true" />The Foundry Stage</li>
    <li><span className={styles.box} aria-hidden="true" />The Glasshouse</li>
  </ul>,
  <div key="quote" className={styles.quotes}>
    <QuoteCard date="Harbor Hall" team="Held 7 days" status="Quote Received" />
    <QuoteCard date="The Foundry Stage" team="Held 3 days" status="Quote Received" />
  </div>,
  <div key="confirm" className={styles.confirm}>
    <StatusPill tone="confirmed">Confirmed</StatusPill>
    <span>Harbor Hall · Confirmed by Maya Reyes and the venue team</span>
  </div>,
  <dl key="host" className={styles.details}>
    <div><dt>Arrival</dt><dd>16:00, loading bay B</dd></div>
    <div><dt>Organizer</dt><dd>Northlight Events</dd></div>
    <div><dt>Doors</dt><dd>18:30</dd></div>
  </dl>,
];

/** Product moments for the venue flow: List, Receive, Quote, Host. */
export const venueMoments: ReactNode[] = [
  <ul key="list" className={styles.choose}>
    <li><span className={styles.boxOn} aria-hidden="true" />Main Hall · 180 seated</li>
    <li><span className={styles.boxOn} aria-hidden="true" />Terrace · 120 standing</li>
    <li><span className={styles.box} aria-hidden="true" />Studio · 40 seated</li>
  </ul>,
  <div key="receive" className={styles.request}>
    <span className={styles.eyebrow}>New Request · Northlight Events</span>
    <p>Product launch for 180 guests on Saturday, 14 Nov 2026. Daylight and a stage.</p>
    <div className={styles.tags}>
      <StatusPill tone="info">Fits Main Hall</StatusPill>
      <StatusPill>Date Open</StatusPill>
    </div>
  </div>,
  <QuoteCard key="quote" date="Saturday, 14 Nov 2026" team="Held 7 days" status="Quote Sent" />,
  <dl key="host" className={styles.details}>
    <div><dt>Organizer</dt><dd>Maya Reyes</dd></div>
    <div><dt>Arrival</dt><dd>16:00, loading bay B</dd></div>
    <div><dt>Doors</dt><dd>18:30</dd></div>
  </dl>,
];
