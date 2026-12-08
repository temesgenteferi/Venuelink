import Image from "next/image";
import Link from "next/link";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./Audiences.module.css";

const sides = [
  {
    label: "For Organizers",
    title: "Planning a Launch, Dinner or Summit",
    body: "Browse rooms by the kind of event you are planning, or send one request and let the shortlist come to you.",
    action: "Find a Venue",
    href: "/venues",
    image: { src: "/images/people/guest-phone-evening.webp", alt: "An organizer browsing venues on his phone in the evening", position: "62% center" },
  },
  {
    label: "For Venue Teams",
    title: "Running a Hall, Loft or Terrace",
    body: "List your spaces once and hear from organizers whose plans suit your rooms and your calendar.",
    action: "List Your Venue",
    href: "/for-venues",
    image: { src: "/images/people/host-denim-meeting.webp", alt: "A venue host talking with a guest", position: "center 35%" },
  },
];

/** Home: the two audiences, each leading to its own page. */
export function Audiences() {
  return (
    <section className={styles.section} aria-labelledby="audiences-title">
      <div className="container">
        <div className={styles.head}>
          <DotLabel>Who It Is For</DotLabel>
          <Headline id="audiences-title" lead="Two Sides of" accent="Every Booking" />
        </div>
        <ul className={styles.grid}>
          {sides.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={styles.card}>
                <span className={styles.media}>
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className={styles.photo}
                    style={{ objectPosition: s.image.position }}
                  />
                </span>
                <span className={styles.label}>{s.label}</span>
                <span className={styles.title}>{s.title}</span>
                <span className={styles.body}>{s.body}</span>
                <span className={styles.action}>
                  {s.action}
                  <span aria-hidden="true" className={styles.arrow}>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
