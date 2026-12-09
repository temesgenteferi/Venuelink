"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./Practice.module.css";

type Story = {
  kind: string;
  title: string;
  body: string;
  outcomes: string[];
  image: { src: string; alt: string; position: string };
};

/** Sample stories for layout, built on the brand placeholders. Replace with real ones before launch. */
const stories: Story[] = [
  {
    kind: "Product Launch · 180 Guests",
    title: "Maya Reyes Finds a Stage in Lisbon",
    body: "Northlight Events needed daylight, a stage and room for 180 on a Saturday in November. Maya described it once and chose who to ask.",
    outcomes: ["One brief reached the four venues she picked", "Quotes compared side by side, in one view", "Harbor Hall confirmed by Maya and the venue team"],
    image: { src: "/images/stage.jpg", alt: "Maya Reyes presenting on stage at a product launch", position: "70% 40%" },
  },
  {
    kind: "Leadership Summit · 400 Guests",
    title: "A Summit That Needed More Than a Hall",
    body: "A main stage, three breakout rooms and catering for 400 in Berlin. The request carried all of it, so venues could answer in full.",
    outcomes: ["Stage, breakouts and catering in a single request", "Two venues held the date while the team decided", "Run sheet shared with The Foundry Stage before the day"],
    image: { src: "/images/people/planner-floral.webp", alt: "An event planner reviewing summit venues", position: "55% 30%" },
  },
  {
    kind: "Evening Reception · 150 Standing",
    title: "A Terrace in Barcelona, With a Plan for Rain",
    body: "An evening reception for 150, outdoors if the weather allowed. The shortlist only showed terraces with an indoor fallback.",
    outcomes: ["Shortlist limited to terraces with evening access", "Rain plan agreed with Orchard Terrace up front", "Guest numbers updated without starting over"],
    image: { src: "/images/laptop.jpg", alt: "Planning the reception on the Venuelink site", position: "center" },
  },
];

/** In practice: one story at a time, photo with a call to action on the left, outcomes on the right. */
export function Practice() {
  const [index, setIndex] = useState(0);
  const story = stories[index];
  const go = (step: number) => setIndex((i) => (i + step + stories.length) % stories.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section data-theme="indigo" className={styles.section} aria-labelledby="practice-title">
      <div className="container">
        <div className={styles.head}>
          <DotLabel live>In Practice</DotLabel>
          <Headline id="practice-title" size="display-l" lead="What It Looks Like" accent="in Practice" />
        </div>

        <div className={styles.grid} aria-roledescription="carousel" aria-label="Event stories">
          <figure className={styles.media}>
            <Image
              key={story.image.src}
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.photo}
              style={{ objectPosition: story.image.position }}
            />
            <Link href="/assist#describe" className={styles.card} data-theme="light">
              <span className={styles.cardTitle}>Plan Yours the Same Way</span>
              <span className={styles.cardAction}>
                Describe Your Event
                <span aria-hidden="true" className={styles.arrow}>→</span>
              </span>
            </Link>
          </figure>

          <div className={styles.copy} key={story.title} aria-live="polite">
            <span className={styles.kind}>{story.kind}</span>
            <h3 className={styles.title}>{story.title}</h3>
            <p className={styles.body}>{story.body}</p>
            <p className={styles.outcomesLabel}>How It Went</p>
            <ul className={styles.outcomes}>
              {story.outcomes.map((o) => (
                <li key={o}>
                  <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.check}>
                    <path d="M3 8.5 6.5 12 13 4.5" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.nav}>
            <span className={styles.count}>
              {pad(index + 1)} <span>/ {pad(stories.length)}</span>
            </span>
            <button type="button" className={styles.navButton} onClick={() => go(-1)} aria-label="Previous story">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className={styles.navButton} onClick={() => go(1)} aria-label="Next story">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
