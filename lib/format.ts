/** "December 9, 2026", in Hawaii time. */
export function formatDate(iso: string | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Pacific/Honolulu",
  });
}

export function isoDate(iso?: string): string {
  return iso ? new Date(iso).toISOString() : "";
}

/** Reading time from the character count (about 1,200 per minute in English). */
export function readingMinutes(chars?: number): number {
  if (!chars) return 1;
  return Math.max(1, Math.round(chars / 1200));
}

export function escapeHtml(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Anchor id from a heading (table of contents). */
export function slugifyHeading(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 80) || "section"
  );
}

/** Cuts the text at the limit without breaking a word. */
export function clip(text: string, max: number): string {
  if (!text || text.length <= max) return text || "";
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "") + "…";
}

/** JSON-LD inside <script>, with "<" escaped like the root layout does. */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
