import Image from "next/image";
import { BrandLines } from "@/components/ui/BrandLines";
import { footerLinks } from "@/lib/content";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer data-theme="dark" className={styles.footer}>
      <div className="container">
        <BrandLines variant={1} className={styles.lines} />
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Image src="/brand/logo-light.svg" alt="Venuelink" width={600} height={96} unoptimized className={styles.logo} />
            <p className={styles.tagline}>One request, many rooms. AI suggests, people decide.</p>
          </div>
          {footerLinks.map((group) => (
            <nav key={group.heading} aria-label={group.heading} className={styles.col}>
              <h2 className={styles.heading}>{group.heading}</h2>
              <ul className={styles.list}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={styles.base}>
          <span>© 2026 Venuelink</span>
          <span>venuelink.co</span>
          <span>@venuelink</span>
        </div>
      </div>
    </footer>
  );
}
