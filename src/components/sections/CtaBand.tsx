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
  /** "photo" sets the band as a dark photo card on a light ground, so it stands apart from the dark footer. */
  variant?: "lines" | "photo";
};

/** Closing call to action on Night Ink, right above the footer, with the crossing lines running off the right edge as in the hero. */
export function CtaBand({
  label = "Get Started",
  lead = "Ready in One Request.",
  accent = "Hosted",
  tail = "by You.",
  primary = { label: "Describe Your Event", href: "/assist#describe" },
  secondary = { label: "List Your Venue", href: "/for-venues" },
  variant = "lines",
}: CtaBandProps) {
  const content = (
    <>
      <DotLabel>{label}</DotLabel>
      <Headline id={variant === "photo" ? "cta-title-photo" : "cta-title"} size="display-l" lead={lead} accent={accent} tail={tail} />
      <div className={styles.ctas}>
        <Button href={primary.href} variant="primary">
          {primary.label}
        </Button>
        <Button href={secondary.href} variant="outline">
          {secondary.label}
        </Button>
      </div>
    </>
  );

  if (variant === "photo") {
    return (
      <section data-theme="light" className={styles.photoSection} aria-labelledby="cta-title-photo">
        <div className="container">
          <div data-theme="dark" className={styles.card}>
            <div className={styles.cardMedia}>
              <Image
                src="/images/people/planner-floral.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
                className={styles.cardPhoto}
              />
            </div>
            <div className={styles.cardContent}>{content}</div>
            {/* Lines 03 fades to transparent, so it sits over the photo without dark ends. */}
            <div className={styles.cardLines} aria-hidden="true">
              <Image src="/brand/lines-03.svg" alt="" width={2267} height={283} unoptimized className={styles.linesImg} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section data-theme="dark" className={styles.section} aria-labelledby="cta-title">
      <div className={`container ${styles.inner}`}>
        {content}
      </div>
      <div className={styles.lines} aria-hidden="true">
        <Image src="/brand/lines-01.svg" alt="" width={2267} height={304} unoptimized className={styles.linesImg} />
      </div>
    </section>
  );
}
