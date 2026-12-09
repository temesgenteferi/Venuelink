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
  theme?: "dark" | "light";
};

/**
 * Closing call to action, right above the footer, with the crossing lines running off the right edge.
 * Dark uses lines 01 as in the hero; light uses lines 03, which fades to transparent rather than to #090B2A.
 */
export function CtaBand({
  label = "Get Started",
  lead = "Ready in One Request.",
  accent = "Hosted",
  tail = "by You.",
  primary = { label: "Describe Your Event", href: "/assist#describe" },
  secondary = { label: "List Your Venue", href: "/for-venues" },
  theme = "dark",
}: CtaBandProps) {
  const lines = theme === "dark" ? { src: "/brand/lines-01.svg", height: 304 } : { src: "/brand/lines-03.svg", height: 283 };
  const titleId = theme === "dark" ? "cta-title" : "cta-title-light";
  return (
    <section data-theme={theme} className={styles.section} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <DotLabel>{label}</DotLabel>
        <Headline id={titleId} size="display-l" lead={lead} accent={accent} tail={tail} />
        <div className={styles.ctas}>
          <Button href={primary.href} variant="primary">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="outline">
            {secondary.label}
          </Button>
        </div>
      </div>
      <div className={styles.lines} aria-hidden="true">
        <Image src={lines.src} alt="" width={2267} height={lines.height} unoptimized className={styles.linesImg} />
      </div>
    </section>
  );
}
