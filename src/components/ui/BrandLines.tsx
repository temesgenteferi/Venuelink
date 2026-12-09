import Image from "next/image";

type BrandLinesProps = {
  variant?: 1 | 2 | 3;
  className?: string;
};

const SIZES = { 1: [2267, 304], 2: [2267, 283], 3: [2267, 283] } as const;

/**
 * The brand's crossing-lines artwork. A finished vector: placed whole,
 * scaled proportionally, never redrawn, cropped or recoloured. Lines 01 and 02 fade to dark, so they need a dark ground; lines 03 fades to transparent.
 */
export function BrandLines({ variant = 1, className }: BrandLinesProps) {
  const [width, height] = SIZES[variant];
  return (
    <Image
      src={`/brand/lines-0${variant}.svg`}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={className}
      style={{ width: "100%", height: "auto" }}
      unoptimized
    />
  );
}
