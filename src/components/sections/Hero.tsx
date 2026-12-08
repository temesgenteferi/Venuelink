import Image from "next/image";
import { SiteHeader } from "@/components/site/SiteHeader";
import { AssistChip } from "@/components/ui/AssistChip";
import { Button } from "@/components/ui/Button";
import { Headline } from "@/components/ui/Headline";
import { QuoteCard } from "@/components/ui/QuoteCard";
import styles from "./Hero.module.css";

/**
 * Home opener. Left-aligned headline, intro and two pills on Night Ink, the brand's
 * crossing-lines artwork placed whole on the right (running off the edge), then a wide
 * photo card with product moments floating on it.
 */
export function Hero() {
  return (
    <section data-theme="dark" className={styles.hero} aria-labelledby="hero-title">
      <SiteHeader />

      <div className={styles.intro}>
        <div className={`container ${styles.introInner}`}>
          <div className={styles.copy}>
            <Headline as="h1" id="hero-title" size="display-l" lead="Where Events Meet the" accent="Right Room" className={styles.title} />
            <p className={styles.lede}>
              Describe your event once. Assist matches it to venues that fit your date, guests and budget.
            </p>
            <div className={styles.ctas}>
              <Button href="/assist#describe" variant="light">
                Describe Your Event
              </Button>
              <Button href="/for-venues" variant="subtle">
                List Your Venue
              </Button>
            </div>
          </div>
        </div>
        {/* Brand artwork, used whole and unedited. Scaled only; the frame lets it run off the right edge. */}
        <div className={styles.lines} aria-hidden="true">
          <Image src="/brand/lines-01.svg" alt="" width={2267} height={304} priority unoptimized className={styles.linesImg} />
        </div>
      </div>

      <div className={`wide ${styles.stage}`}>
        <figure className={styles.media}>
          <Image
            src="/images/hero-host.webp"
            alt="An event organizer smiling during a planning conversation"
            fill
            priority
            unoptimized
            sizes="100vw"
            className={styles.photo}
          />
          <div className={styles.moments}>
            <AssistChip float title="Matched to Your Date and Budget" meta="Harbor Hall · 96% match · 180 guests" />
            <QuoteCard date="Saturday, 14 Nov 2026" team="Northlight Events" status="Quote Received" />
          </div>
        </figure>
      </div>
    </section>
  );
}
