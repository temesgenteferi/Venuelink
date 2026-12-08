import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { nav } from "@/lib/content";
import { MenuButton } from "./MenuButton";
import { NavLinks } from "./NavLinks";
import styles from "./SiteHeader.module.css";

/** Sits inside each page's dark opener. */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="Venuelink home">
          <Image src="/brand/logo-light.svg" alt="Venuelink" width={600} height={96} priority unoptimized />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <NavLinks items={nav} />
        </nav>
        <div className={styles.actions}>
          <a href="#" className={styles.login}>
            Log In
          </a>
          <Button href="/assist#describe" variant="light" size="sm">
            Describe Your Event
          </Button>
          <MenuButton />
        </div>
      </div>
    </header>
  );
}
