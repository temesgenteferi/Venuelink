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
};

/** Closing call to action on Night Ink, right above the footer, with the crossing lines running off the right edge as in the hero. */
export function CtaBand({
  label = "Get Started",
  lead = "Ready in One Request.",
  accent = "Hosted",
  tail = "by You.",
  primary = { label: "Describe Your Event", href: "/assist#describe" },
  secondary = { label: "List Your Venue", href: "/for-venues" },
}: CtaBandProps) {
  return (
    <section data-theme="dark" className={styles.section} aria-labelledby="cta-title">
      <div className={`container ${styles.inner}`}>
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
      <div className={styles.lines} aria-hidden="true">
        <Image src="/brand/lines-01.svg" alt="" width={2267} height={304} unoptimized className={styles.linesImg} />
      </div>
    </section>
  );
}
