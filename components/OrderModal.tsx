"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { trucks } from "@/data/site";
import Photo from "./Photo";

type Ctx = { open: () => void };
const OrderCtx = createContext<Ctx>({ open: () => {} });

export function useOrderModal() {
  return useContext(OrderCtx);
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  // Maps load only after the first open, so the page itself stays light.
  const [mapsReady, setMapsReady] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const firstOpt = useRef<HTMLAnchorElement | null>(null);

  const open = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    firstOpt.current?.focus();
    const t = setTimeout(() => setMapsReady(true), 320);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <OrderCtx.Provider value={{ open }}>
      {children}
      <div
        className={`om${isOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="omTitle"
        aria-hidden={!isOpen}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="om-box">
          <button className="om-close" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
          <span className="mono">Order online</span>
          <h3 id="omTitle">Which truck?</h3>
          <p>Pick a location and we&apos;ll take you to its online menu.</p>
          <div className="om-opts">
            {trucks.map((t, i) => (
              <a
                key={t.id}
                ref={i === 0 ? firstOpt : undefined}
                className={`om-opt ${t.id === "haleiwa" ? "h" : "k"}`}
                href={t.orderUrl}
                target="_blank"
                rel="noopener"
                onClick={() => setTimeout(close, 100)}
              >
                <span className="om-photo">
                  {isOpen && (
                    <Photo
                      src={t.photo.src}
                      alt={t.photo.alt}
                      fill
                      sizes="(max-width: 640px) 90vw, 40vw"
                      style={{ objectPosition: t.photo.position }}
                    />
                  )}
                </span>
                <span className="mono">{t.label}</span>
                <b>{t.name}</b>
                <small>
                  {t.shortAddress}
                  <br />
                  {t.hoursShort}
                </small>
                <span className="om-map">
                  <iframe
                    src={mapsReady ? t.mapEmbed : undefined}
                    title={`Map: ${t.name} truck`}
                    tabIndex={-1}
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </span>
                <span className="mono om-go">Order here →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </OrderCtx.Provider>
  );
}

export function OrderButton({ className = "btn btn-pink" }: { className?: string }) {
  const { open } = useOrderModal();
  return (
    <a
      href="#order"
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        open();
      }}
    >
      Order online →
    </a>
  );
}
