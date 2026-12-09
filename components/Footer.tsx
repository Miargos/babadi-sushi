"use client";

import { useState } from "react";
import { INSTAGRAM } from "@/data/site";
import BrandImage from "./BrandImage";

type Props = {
  /** Off the home page, section links point back to "/#…". */
  home?: boolean;
  /** Adds the Blog link once at least one post is published. */
  hasBlog?: boolean;
};

export default function Footer({ home = true, hasBlog = false }: Props) {
  const base = home ? "" : "/";
  // Newsletter is visual only for now: no email service is connected yet.
  const [joined, setJoined] = useState(false);

  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <h3>Hot roll drops, new spots & dessert specials.</h3>
            <form
              className="news"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <input type="email" placeholder="your@email.com" aria-label="Email" required />
              <button className="btn btn-pink" type="submit">
                {joined ? "Obrigado! ✓" : "Join →"}
              </button>
            </form>
          </div>
          <nav className="foot-links">
            <a href={`${base}#menu`}>Menu</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={`${base}#sweet`}>Dessert</a>
            <a href="#">TikTok</a>
            <a href={`${base}#catering`}>Catering</a>
            <a href="#">Google Maps</a>
            <a href={`${base}#visit`}>Find us</a>
            <a href="#">Gift cards</a>
            {hasBlog && <a href="/blog">Blog</a>}
          </nav>
        </div>
      </div>
      <div className="giant" aria-hidden="true">
        <BrandImage src="/img/brand/Babadi2.svg" width={350} height={67} />
      </div>
      <div className="foot-bar wrap mono">
        <span>© 2026 Babadi Sushi · Kahuku & Haleʻiwa, HI</span>
        <span>Brazilian style sushi · Made with aloha</span>
      </div>
    </footer>
  );
}
