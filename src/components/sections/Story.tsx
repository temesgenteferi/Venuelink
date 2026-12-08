import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./Story.module.css";

export function Story() {
  return (
    <section id="assist" data-theme="indigo" className={styles.section} aria-labelledby="story-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <DotLabel live>In Practice</DotLabel>
          <Headline id="story-title" size="heading-1" lead="One Request," accent="Many Rooms" />
          <p className={styles.body}>
            Maya Reyes plans launches and summits. One request replaced a week of back-and-forth emails, and she still made the final
            call on every venue.
          </p>
          <Button href="/how-it-works" variant="primary">
            See How It Works
          </Button>
        </div>
        <figure className={styles.media}>
          <Image
            src="/images/laptop.jpg"
            alt="The Venuelink site open on a laptop"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.photo}
          />
        </figure>
      </div>
    </section>
  );
}
