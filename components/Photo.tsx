import Image from "next/image";
import type { CSSProperties } from "react";

type Base = {
  src: string;
  alt: string;
  /** Responsive candidate width. Required so the optimizer does not ship the full JPEG. */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /**
   * The single hero photograph that is the LCP element.
   * Eager load and high fetch priority. Every other photo stays lazy.
   */
  lcp?: boolean;
};

type FillPhoto = Base & { fill: true };
type FixedPhoto = Base & { width: number; height: number; fill?: false };

/**
 * Raster photo through next/image (AVIF/WebP, srcset).
 * SVGs stay on BrandImage — the optimizer does not recompress them.
 */
export default function Photo({ lcp, alt, ...rest }: FillPhoto | FixedPhoto) {
  return (
    <Image
      alt={alt}
      {...rest}
      {...(lcp
        ? { loading: "eager" as const, fetchPriority: "high" as const }
        : { loading: "lazy" as const })}
    />
  );
}
