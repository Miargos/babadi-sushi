"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The story film is about 14MB. Keep it out of the initial request:
 * the poster paints immediately, and the file URL is attached only once
 * the frame is near the viewport. preload=none still waits for play.
 */
export default function StoryVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSrc("/img/story.mp4");
          io.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster="/img/story-poster.webp"
      controls
      playsInline
      preload="none"
      aria-label="Samara and Leticia telling the Babadi Sushi story"
    />
  );
}
