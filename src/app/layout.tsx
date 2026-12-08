import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fluent = localFont({
  src: [
    { path: "./fonts/Fluent-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Fluent-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/Fluent-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Fluent-RegularItalic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Fluent-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Fluent-MediumItalic.ttf", weight: "500", style: "italic" },
  ],
  variable: "--font-fluent",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Venuelink | Where Events Meet the Right Room",
    template: "%s | Venuelink",
  },
  description:
    "Describe your event once. Assist matches it to venues that fit your date, guests and budget, and you decide who to ask for a quote.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fluent.variable}>
      <body>{children}</body>
    </html>
  );
}
