import Image from "next/image";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { DotLabel } from "@/components/ui/DotLabel";
import { Headline } from "@/components/ui/Headline";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  label: string;
  lead?: string;
  accent: string;
  tail?: string;
  lede: string;
  /** Buttons under the intro. */
  children?: ReactNode;
  /** Photo on the right. Shown at roughly half width, so 1200px sources stay sharp. */
  image: { src: string; alt: string; position?: string };
  /** A product moment floating on the photo. */
  moment?: ReactNode;
};

/** Dark opener for inner pages, in the home hero's language: copy left, photo and a product moment right. */
export function PageHero({ label, lead, accent, tail, lede, children, image, moment }: PageHeroProps) {
  return (
    <section data-theme="dark" className={styles.hero} aria-labelledby="page-title">
      <SiteHeader />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <DotLabel>{label}</DotLabel>
          <Headline as="h1" id="page-title" size="display-l" lead={lead} accent={accent} tail={tail} className={styles.title} />
          <p className={styles.lede}>{lede}</p>
          {children ? <div className={styles.ctas}>{children}</div> : null}
        </div>
        <figure className={styles.media}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.photo}
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          {moment ? <div className={styles.moment}>{moment}</div> : null}
        </figure>
      </div>
    </section>
  );
}
