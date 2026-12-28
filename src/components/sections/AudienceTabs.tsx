"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import { StatusPill } from "@/components/ui/StatusPill";
import styles from "./AudienceTabs.module.css";

type Point = { title: string; body: string; moment: ReactNode };
type Side = {
  id: "organizers" | "venues";
  tab: string;
  icon: ReactNode;
  points: Point[];
  cta: { label: string; href: string };
  image: { src: string; alt: string; position: string };
};

const OrganizerIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4M8 14h3" />
  </svg>
);

const VenueIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 10 12 4l9 6M5 10v10h14V10M10 20v-5h4v5" />
  </svg>
);

const sides: Side[] = [
  {
    id: "organizers",
    tab: "Organizers",
    icon: OrganizerIcon,
    cta: { label: "Find a Venue", href: "/venues" },
    image: { src: "/images/people/organizer-window-laptop.webp", alt: "An organizer planning an event on his laptop beside a sunny window", position: "78% center" },
    points: [
      {
        title: "Start With What You Know",
        body: "A date, a guest count and the feel you want are enough to begin. The details can follow.",
        moment: (
          <div className={styles.request}>
            <span className={styles.eyebrow}>New Request</span>
            <p>A team dinner for 90 on Friday, 4 Dec 2026. Warm, a little private, in Amsterdam.</p>
            <div className={styles.tags}>
              <StatusPill tone="info">90 Guests</StatusPill>
              <StatusPill tone="info">4 Dec 2026</StatusPill>
              <StatusPill tone="info">Seated Dinner</StatusPill>
            </div>
          </div>
        ),
      },
      {
        title: "A Shortlist by the Afternoon",
        body: "Rooms that suit your plans arrive with their reasons, ready to compare side by side.",
        moment: (
          <div className={styles.list}>
            <span className={styles.eyebrow}>Shortlist · Dinner for 90</span>
            <ul>
              <li><span>The Glasshouse<small>Amsterdam · 90 seated</small></span><StatusPill tone="info">Date Open</StatusPill></li>
              <li><span>Atelier Nine<small>Paris · 60 seated</small></span><StatusPill tone="waiting">Too Small</StatusPill></li>
              <li><span>Lantern Hall<small>Kyoto · 240 seated</small></span><StatusPill tone="waiting">Checking</StatusPill></li>
            </ul>
          </div>
        ),
      },
      {
        title: "Choose the Room, Then Relax",
        body: "Once you confirm, contacts, timings and notes stay with the booking until the evening itself.",
        moment: (
          <div className={styles.booked}>
            <span className={styles.eyebrow}><span className={styles.dot} />Booking Confirmed</span>
            <span className={styles.big}>The Glasshouse, Amsterdam</span>
            <span className={styles.sub}>Friday, 4 Dec 2026 · 90 guests · 19:00</span>
          </div>
        ),
      },
    ],
  },
  {
    id: "venues",
    tab: "Venue Teams",
    icon: VenueIcon,
    cta: { label: "List Your Venue", href: "/for-venues" },
    image: { src: "/images/people/host-denim-meeting.webp", alt: "A venue host talking with a guest", position: "center 35%" },
    points: [
      {
        title: "Fill the Dates That Matter",
        body: "Hear from organizers whose events suit your rooms, your capacity and your open dates.",
        moment: (
          <div className={styles.list}>
            <span className={styles.eyebrow}>Open Dates · Riverside Library Rooms</span>
            <ul>
              <li><span>Thu, 21 Jan 2027<small>Talk · 120 seated</small></span><StatusPill tone="info">New Request</StatusPill></li>
              <li><span>Sat, 30 Jan 2027<small>Dinner · 100 seated</small></span><StatusPill tone="info">New Request</StatusPill></li>
              <li><span>Fri, 5 Feb 2027<small>No requests yet</small></span><StatusPill>Open</StatusPill></li>
            </ul>
          </div>
        ),
      },
      {
        title: "Quote With Everything in Front of You",
        body: "Each request arrives with guests, budget and style, so a clear reply takes minutes.",
        moment: (
          <dl className={styles.brief}>
            <span className={styles.eyebrow}>Brief · Talk for 120</span>
            <div><dt>Date</dt><dd>Thursday, 21 Jan 2027</dd></div>
            <div><dt>Layout</dt><dd>Theatre, small stage</dd></div>
            <div><dt>Budget</dt><dd>Within your range</dd></div>
            <span className={styles.reply}>Reply With a Quote</span>
          </dl>
        ),
      },
      {
        title: "Host With Fewer Surprises",
        body: "Timings, contacts and notes are shared before the day, not discovered on it.",
        moment: (
          <dl className={styles.brief}>
            <span className={styles.eyebrow}>Run Sheet · Thu, 21 Jan 2027</span>
            <div><dt>Crew Arrival</dt><dd>15:30, side entrance</dd></div>
            <div><dt>Doors</dt><dd>18:00</dd></div>
            <div><dt>Talk Starts</dt><dd>18:30</dd></div>
          </dl>
        ),
      },
    ],
  },
];

const steps = sides.flatMap((side, sideIndex) => side.points.map((_, point) => ({ sideIndex, point })));

/**
 * Who It Is For, scroll-driven. The tabs and the stage stay pinned while the page scrolls
 * through every point: the three for organizers, then the three for venue teams.
 * Each point's line fills as you scroll through it; tabs and points jump to their place.
 */
export function AudienceTabs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { sideIndex, point } = steps[step];
  const side = sides[sideIndex];

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;
      const rect = track.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      const exact = progress * steps.length;
      const index = Math.min(steps.length - 1, Math.floor(exact));
      section.style.setProperty("--step-progress", String(Math.min(1, exact - index)));
      setStep(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** Scroll the page to the start of a step, a little in so it reads as that step. */
  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const travel = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY + (travel * (index + 0.05)) / steps.length;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  }

  const firstStepOf = (i: number) => steps.findIndex((s) => s.sideIndex === i);

  return (
    <section ref={sectionRef} data-ground="light" className={styles.section} aria-labelledby="audience-tabs-title">
      <div className={`container ${styles.head}`}>
        <DotLabel>Who It Is For</DotLabel>
        <Headline id="audience-tabs-title" lead="Two Sides of" accent="Every Booking" />
      </div>

      <div ref={trackRef} className={styles.track} style={{ ["--steps" as string]: steps.length }}>
        <div className={styles.stage}>
          <div className="container">
            <div className={styles.tabs} aria-label="Who it is for">
              {sides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={styles.tab}
                  aria-current={i === sideIndex || undefined}
                  onClick={() => goTo(firstStepOf(i))}
                >
                  <span className={styles.icon}>{s.icon}</span>
                  {s.tab}
                </button>
              ))}
            </div>

            <div className={styles.body}>
              <div className={styles.copy}>
                <ol className={styles.points}>
                  {side.points.map((p, i) => (
                    <li key={`${side.id}-${p.title}`} className={styles.point} data-active={i === point || undefined}>
                      <span className={styles.line} aria-hidden="true">
                        {i === point ? <span className={styles.fill} /> : null}
                      </span>
                      <button
                        type="button"
                        className={styles.pointButton}
                        aria-current={i === point || undefined}
                        onClick={() => goTo(firstStepOf(sideIndex) + i)}
                      >
                        <span className={styles.pointTitle}>{p.title}</span>
                        <span className={styles.pointBody}>{p.body}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <Button href={side.cta.href} variant="primary" className={styles.cta}>
                  {side.cta.label}
                </Button>
              </div>

              <figure className={styles.media}>
                <Image
                  key={side.image.src}
                  src={side.image.src}
                  alt={side.image.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  className={styles.photo}
                  style={{ objectPosition: side.image.position }}
                />
                <div className={styles.panel} data-theme="dark" key={`${side.id}-${point}`}>
                  {side.points[point].moment}
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
