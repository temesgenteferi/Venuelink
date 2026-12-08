"use client";

import { OPEN_MENU_EVENT } from "./SiteMenu";
import styles from "./SiteHeader.module.css";

/** Opens the site menu from the page header on screens where the nav links are hidden. */
export function MenuButton() {
  return (
    <button
      type="button"
      className={styles.menuButton}
      aria-controls="site-menu"
      onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}
    >
      <span className="visually-hidden">Open menu</span>
      <span className={styles.burger} aria-hidden="true" />
    </button>
  );
}
