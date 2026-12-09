import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./CtaBand.module.css";

type CtaBandProps = {
  label?: string;
  lead?: string;
  accent?: string;
  tail?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Drop the top padding when the section above is on the same light ground and already ends with --section-y. */
  flushTop?: boolean;
};

/**
 * Closing call to action, right above the footer: a dark photo card on the light ground,
 * so it stands apart from the dark footer. The photo fades into Night Ink on the left.
 */
export function CtaBand({
  label = "Get Started",
  lead = "Ready in One Request.",
  accent = "Hosted",
  tail = "by You.",
  primary = { label: "Describe Your Event", href: "/assist#describe" },
  secondary = { label: "List Your Venue", href: "/for-venues" },
  flushTop = false,
}: CtaBandProps) {
  return (
    <section
      data-theme="light"
      className={[styles.section, flushTop && styles.flushTop].filter(Boolean).join(" ")}
      aria-labelledby="cta-title"
    >
      <div className="container">
        <div data-theme="dark" className={styles.card}>
          <div className={styles.media}>
            <Image
              src="/images/people/planner-floral.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 64vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.content}>
            <DotLabel>{label}</DotLabel>
            <Headline id="cta-title" size="display-l" lead={lead} accent={accent} tail={tail} />
            <div className={styles.ctas}>
              <Button href={primary.href} variant="primary">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="outline">
                {secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
