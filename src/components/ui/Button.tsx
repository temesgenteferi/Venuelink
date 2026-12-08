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

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link href={rest.href} className={classes} {...rest.linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = "buttonProps" in rest ? rest.buttonProps : undefined;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
