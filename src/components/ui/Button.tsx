import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "solid" | "outline" | "light" | "subtle";
type Size = "md" | "sm";

type Common = { variant?: Variant; size?: Size; className?: string; children: string };
type LinkProps = Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type NativeButtonProps = Omit<ComponentProps<"button">, "className" | "children">;

type ButtonProps = Common & ({ href: string; linkProps?: LinkProps } | { href?: undefined; buttonProps?: NativeButtonProps });

/** Pill button. Labels are Title Case verbs. Links navigate, buttons act. */
export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = [styles.button, styles[variant], size === "sm" && styles.sm, className].filter(Boolean).join(" ");
  // On hover the label rolls up and a copy rolls in from below. The copy is hidden from screen readers.
  const label = (
    <span className={styles.roll}>
      <span className={styles.track}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link href={rest.href} className={classes} aria-label={children} {...rest.linkProps}>
        {label}
      </Link>
    );
  }

  const buttonProps = "buttonProps" in rest ? rest.buttonProps : undefined;
  return (
    <button type="button" className={classes} aria-label={children} {...buttonProps}>
      {label}
    </button>
  );
}
