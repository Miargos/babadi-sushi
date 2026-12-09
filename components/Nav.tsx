"use client";

import { useEffect, useState } from "react";
import BrandImage from "./BrandImage";
import { OrderButton } from "./OrderModal";

const links = [
  { href: "#story", label: "Our story" },
  { href: "#menu", label: "Menu" },
  { href: "#sweet", label: "Dessert" },
  { href: "#catering", label: "Catering" },
  { href: "#visit", label: "Find us" },
];

type Props = {
  /** Off the home page, section links point back to "/#…" and the logo to "/". */
  home?: boolean;
  /** Adds the Blog link once at least one post is published. */
  hasBlog?: boolean;
};

export default function Nav({ home = true, hasBlog = false }: Props) {
  const base = home ? "" : "/";
  const items = hasBlog ? [...links, { href: "/blog", label: "Blog" }] : links;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 30);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <a href={home ? "#top" : "/"} className="logo" aria-label="Babadi Sushi home">
          <BrandImage src="/img/brand/Babadi1.svg" alt="Babadi Sushi" width={350} height={67} className="logo-word" />
        </a>
        <ul>
          {items.map((l) => (
            <li key={l.href}>
              <a href={l.href.startsWith("#") ? base + l.href : l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <OrderButton />
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
