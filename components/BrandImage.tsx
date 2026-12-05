import type { CSSProperties } from "react";

type Props = {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
};

/** Brand SVG. Width and height reserve the aspect ratio; loading is lazy so React does not preload it. */
export default function BrandImage({ src, alt = "", width, height, className, style }: Props) {
  const decorative = alt === "";
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      aria-hidden={decorative ? true : undefined}
    />
  );
}
