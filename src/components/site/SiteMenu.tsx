"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { nav } from "@/lib/content";
import { NavLinks } from "./NavLinks";
import styles from "./SiteMenu.module.css";

/** Other components open the menu by dispatching this event (the mobile header button does). */
export const OPEN_MENU_EVENT = "venuelink:open-menu";

/**
 * Bar that slides in when you scroll back up past the page header, and the full-screen menu it opens.
 * On desktop it is the full header again (logo, links, Log In, call to action), as on Clusia; where the
 * links do not fit it is compact (logo, call to action and menu).
 */
export function SiteMenu() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openMenu = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  // Show the compact bar only while scrolling up, once the page header is out of view.
  // Scrolling down hides it so it never covers what you are reading.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (y <= 160) setScrolled(false);
      else if (delta < -6) setScrolled(true);
      else if (delta > 6) setScrolled(false);
      if (Math.abs(delta) > 6 || y <= 160) last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_MENU_EVENT, openMenu);
    return () => window.removeEventListener(OPEN_MENU_EVENT, openMenu);
  }, [openMenu]);

  // Close when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // After closing, send focus back to whatever opened the menu. Runs after the bar stops being inert.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) returnFocus.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // While open: lock page scroll, close on Escape, move focus into the menu.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  return (
    <>
      <div className={styles.bar} data-site-bar data-theme="dark" data-visible={scrolled && !open} inert={!scrolled || open}>
        <Link href="/" className={styles.mark} aria-label="Venuelink home">
          <Image src="/brand/logo-light.svg" alt="" width={600} height={96} unoptimized />
        </Link>
        <nav aria-label="Main" className={styles.barNav}>
          <NavLinks items={nav} />
        </nav>
        <div className={styles.barActions}>
          <a href="#" className={styles.barLogin}>
            Log In
          </a>
          <Button href="/assist#describe" variant="light" size="sm">
            Describe Your Event
          </Button>
          <button type="button" className={styles.menuButton} onClick={openMenu} aria-expanded={open} aria-controls="site-menu">
            <span className="visually-hidden">Open menu</span>
            <span className={styles.burger} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="site-menu"
        className={styles.overlay}
        data-theme="light"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className={`wide ${styles.panel}`}>
          <div className={styles.top}>
            <Link href="/" className={styles.logo} aria-label="Venuelink home">
              <Image src="/brand/logo-dark.svg" alt="Venuelink" width={600} height={96} unoptimized />
            </Link>
            <div className={styles.barActions}>
              <Button href="/assist#describe" variant="primary" size="sm">
                Describe Your Event
              </Button>
              <button ref={closeRef} type="button" className={styles.closeButton} onClick={closeMenu}>
                <span className="visually-hidden">Close menu</span>
                <span className={styles.cross} aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Main" className={styles.nav}>
            <ol className={styles.list}>
              {[{ label: "Home", href: "/" }, ...nav].map((item, i) => {
                const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                    <Link href={item.href} className={styles.item} aria-current={current ? "page" : undefined}>
                      <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className={styles.foot}>
            <span>One request, many rooms. AI suggests, people decide.</span>
            <div className={styles.footLinks}>
              <a href="#">Log In</a>
              <span>venuelink.co</span>
              <span>@venuelink</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
