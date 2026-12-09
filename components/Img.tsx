/* eslint-disable @next/next/no-img-element */
// Responsive <img> over the pre-sized WebP files in /public/img.
// next.config has images.unoptimized, so srcset/sizes are built here instead of by the optimizer.
import manifest from "@/data/images.json";
import type { CSSProperties } from "react";

type Entry = { w: number[]; ratio: number };
const files = manifest as Record<string, Entry>;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  eager?: boolean;
  parallax?: boolean;
  /** Desktop frame size for object-fit: cover; picks the file by whichever side the crop is driven by. */
  cover?: { w: string; h: string };
  style?: CSSProperties;
  draggable?: boolean;
};

export default function Img({ name, alt, sizes = "100vw", className, priority, eager, parallax, cover, style, draggable }: Props) {
  const e = files[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  const largest = e.w[e.w.length - 1];
  const single = ["logo", "bookretreats", "tripaneer"].includes(name);
  const src = single ? `/img/${name}.webp` : `/img/${name}-${largest}.webp`;
  if (cover) sizes = `(min-width: 1024px) ${e.ratio >= 1 ? `calc(${cover.h} * ${e.ratio})` : cover.w}, ${sizes}`;
  const srcSet = single ? undefined : e.w.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={largest}
      height={Math.round(largest / e.ratio)}
      alt={alt}
      className={className}
      style={style}
      draggable={draggable}
      loading={priority || eager ? "eager" : "lazy"}
      data-parallax={parallax ? "" : undefined}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
