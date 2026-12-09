/**
 * Post body (Sanity Portable Text) as HTML, plus the table of contents (H2s).
 * Same Sanity types as the other Miargos blogs (block, image, table, callout).
 * Styles live under `.post-body` in app/blog/blog.css.
 */
import { SITE_URL } from "@/data/site";
import { escapeHtml, slugifyHeading } from "./format";
import { imageDims, imageSrc, imageSrcSet, type PTBlock, type SanityImage } from "./sanity";

export type TocItem = { id: string; text: string };
export type RenderedBody = { html: string; toc: TocItem[]; text: string };

type Span = { _type: "span"; text: string; marks?: string[] };
type MarkDef = { _key: string; _type: string; href?: string; blank?: boolean };
type Block = PTBlock & { style?: string; listItem?: "bullet" | "number"; level?: number; children?: Span[]; markDefs?: MarkDef[] };

/** Links to this site (babadisushi.com, with or without www, or any babadi-sushi*.vercel.app) open in the same tab. */
const SITE_HOST = new URL(SITE_URL).hostname;
function isOwnSite(href: string): boolean {
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    return host === SITE_HOST || host === "babadisushi.com" || /^babadi-sushi(-[a-z0-9]+)?\.vercel\.app$/i.test(host);
  } catch {
    return false;
  }
}

function safeHref(href = ""): string {
  const h = href.trim();
  if (/^(https?:|mailto:|tel:)/i.test(h) || h.startsWith("/") || h.startsWith("#")) return h;
  return "#";
}

function blockText(b: Block): string {
  return (b.children || []).map((c) => c.text || "").join("");
}

function renderSpans(b: Block): string {
  const defs = new Map((b.markDefs || []).map((d) => [d._key, d]));
  return (b.children || [])
    .map((span) => {
      let html = escapeHtml(span.text || "").replace(/\n/g, "<br>");
      for (const m of span.marks || []) {
        if (m === "strong") html = `<strong>${html}</strong>`;
        else if (m === "em") html = `<em>${html}</em>`;
        else {
          const def = defs.get(m);
          if (def && def._type === "link") {
            const href = safeHref(def.href);
            const external = /^https?:/i.test(href) && !isOwnSite(href);
            const attrs = def.blank || external ? ' target="_blank" rel="noopener"' : "";
            html = `<a href="${escapeHtml(href)}"${attrs}>${html}</a>`;
          }
        }
      }
      return html;
    })
    .join("");
}

/** Simple blocks (the key points list) as short HTML, one item per block. */
export function inlineBlocks(blocks: PTBlock[] = []): string[] {
  return (blocks as Block[]).filter((b) => b._type === "block").map(renderSpans).filter(Boolean);
}

function renderList(items: Block[]): string {
  let html = "";
  const stack: { tag: string; level: number }[] = [];
  for (const it of items) {
    const tag = it.listItem === "number" ? "ol" : "ul";
    const level = it.level || 1;
    while (stack.length && stack[stack.length - 1].level > level) html += `</li></${stack.pop()!.tag}>`;
    const top = stack[stack.length - 1];
    if (!top || top.level < level) {
      html += `<${tag}>`;
      stack.push({ tag, level });
    } else if (top.tag !== tag) {
      html += `</li></${stack.pop()!.tag}><${tag}>`;
      stack.push({ tag, level });
    } else {
      html += "</li>";
    }
    html += `<li>${renderSpans(it)}`;
  }
  while (stack.length) html += `</li></${stack.pop()!.tag}>`;
  return html;
}

function renderImage(img: SanityImage): string {
  const src = imageSrc(img, 880);
  if (!src) return "";
  const d = imageDims(img);
  const w = 880;
  const h = d ? Math.round((w * d.height) / d.width) : 587;
  const cap = img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : "";
  return `<figure><img src="${src}" srcset="${imageSrcSet(img, [480, 720, 880, 1320])}" sizes="(max-width: 760px) 100vw, 720px" width="${w}" height="${h}" alt="${escapeHtml(img.alt || "")}" loading="lazy" decoding="async">${cap}</figure>`;
}

function renderTable(t: { caption?: string; hasHeaderRow?: boolean; rows?: { cells?: string[] }[] }): string {
  const rows = (t.rows || []).filter((r) => r && Array.isArray(r.cells));
  if (!rows.length) return "";
  const head = t.hasHeaderRow !== false ? rows[0] : null;
  const body = head ? rows.slice(1) : rows;
  const cap = t.caption ? `<caption>${escapeHtml(t.caption)}</caption>` : "";
  const thead = head ? `<thead><tr>${head.cells!.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("")}</tr></thead>` : "";
  const tbody = `<tbody>${body
    .map((r) => `<tr>${r.cells!.map((c, i) => (i === 0 && head ? `<th scope="row">${escapeHtml(c)}</th>` : `<td>${escapeHtml(c)}</td>`)).join("")}</tr>`)
    .join("")}</tbody>`;
  return `<div class="post-table" role="region" aria-label="${escapeHtml(t.caption || "Table")}" tabindex="0"><table>${cap}${thead}${tbody}</table></div>`;
}

// Tone values come from the Studio (Portuguese ids); the labels on the site are English.
const CALLOUT_LABEL: Record<string, string> = { dica: "Tip", atencao: "Heads up", exemplo: "Example", info: "Good to know" };

function renderCallout(c: { tone?: string; title?: string; text?: string }): string {
  const tone = c.tone && CALLOUT_LABEL[c.tone] ? c.tone : "info";
  const title = c.title || CALLOUT_LABEL[tone];
  const text = escapeHtml(c.text || "").replace(/\n+/g, "<br>");
  return `<aside class="post-callout" data-tone="${tone}"><p class="post-callout__title">${escapeHtml(title)}</p><p>${text}</p></aside>`;
}

export function renderBody(blocks: PTBlock[] = []): RenderedBody {
  const out: string[] = [];
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const plain: string[] = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i] as Block;
    if (b._type === "block" && b.listItem) {
      const group: Block[] = [];
      while (i < blocks.length && (blocks[i] as Block)._type === "block" && (blocks[i] as Block).listItem) group.push(blocks[i++] as Block);
      group.forEach((g) => plain.push(blockText(g)));
      out.push(renderList(group));
      continue;
    }
    i++;
    if (b._type === "block") {
      const text = blockText(b);
      plain.push(text);
      if (!text.trim()) continue;
      const inner = renderSpans(b);
      if (b.style === "h2" || b.style === "h3") {
        const base = slugifyHeading(text);
        let id = base;
        let n = 2;
        while (used.has(id)) id = `${base}-${n++}`;
        used.add(id);
        if (b.style === "h2") toc.push({ id, text });
        out.push(`<${b.style} id="${id}">${inner}</${b.style}>`);
      } else if (b.style === "blockquote") {
        out.push(`<blockquote><p>${inner}</p></blockquote>`);
      } else {
        out.push(`<p>${inner}</p>`);
      }
    } else if (b._type === "image") {
      out.push(renderImage(b as unknown as SanityImage));
    } else if (b._type === "table") {
      out.push(renderTable(b as never));
    } else if (b._type === "callout") {
      const c = b as { text?: string };
      if (c.text) plain.push(c.text);
      out.push(renderCallout(b as never));
    }
  }
  return { html: out.join(""), toc, text: plain.join(" ") };
}
