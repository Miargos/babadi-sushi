/**
 * Blog posts from Sanity (project "Babadi Sushi - Blog", Miargos org).
 * Studio: https://babadisushi.sanity.studio
 *
 * Pages that read from here use `export const revalidate = 3600`: a post
 * published in the Studio shows up on the site within an hour, no redeploy.
 * Only PUBLISHED posts dated now or earlier appear; drafts stay in the Studio.
 *
 * Local test without publishing anything:
 *   BLOG_FIXTURE=path/to/posts.json npm run build
 * The JSON is a list of `Post` (same shape as the queries below).
 */
import { cache } from "react";
import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "egn3vvun";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-29";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // public dataset, no token
  perspective: "published",
});

const builder = createImageUrlBuilder({ projectId, dataset });

/* ---------- types ---------- */

export type SanityImage = {
  _type?: "image";
  asset?: { _ref?: string; _id?: string; url?: string; metadata?: { dimensions?: { width: number; height: number } } };
  alt?: string;
  caption?: string;
  hotspot?: unknown;
  crop?: unknown;
};
export type PTBlock = { _type: string; _key: string; [k: string]: unknown };
export type Category = { _id: string; title: string; slug: string; description?: string };
export type Author = { _id: string; name: string; role?: string; bio?: string; image?: SanityImage };
export type FaqItem = { _key: string; question: string; answer: string };

export type PostSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  mainImage?: SanityImage;
  category?: Category;
  /** Characters of body text, for the reading time. */
  readingChars?: number;
};

export type Post = PostSummary & {
  body: PTBlock[];
  tldr?: PTBlock[];
  ctaOferta?: string;
  faq?: FaqItem[];
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  author?: Author;
};

/* ---------- queries (GROQ) ---------- */

const VISIBLE = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()`;
const IMAGE = `{ ..., asset->{ _id, url, metadata { dimensions } } }`;
const SUMMARY = `
  _id, title, "slug": slug.current, excerpt, publishedAt, updatedAt,
  mainImage ${IMAGE},
  "category": category->{ _id, title, "slug": slug.current, description },
  "readingChars": length(pt::text(body))
`;
const FULL = `
  ${SUMMARY},
  seoTitle, seoDescription, focusKeyword, tldr, ctaOferta,
  body[]{ ..., _type == "image" => ${IMAGE} },
  faq[]{ _key, question, answer },
  "author": author->{ _id, name, role, bio, image ${IMAGE} }
`;

async function fixture(): Promise<Post[] | null> {
  const file = process.env.BLOG_FIXTURE;
  if (!file) return null;
  const { readFile } = await import("node:fs/promises");
  return JSON.parse(await readFile(file, "utf8")) as Post[];
}

const byNewest = (a: PostSummary, b: PostSummary) => b.publishedAt.localeCompare(a.publishedAt);

/** Published posts, newest first. */
export const getPosts = cache(async (): Promise<PostSummary[]> => {
  const fx = await fixture();
  if (fx) return [...fx].sort(byNewest);
  const posts = await client.fetch<PostSummary[]>(`*[${VISIBLE}] | order(publishedAt desc) { ${SUMMARY} }`);
  return posts ?? [];
});

/** One published post by slug, or null. */
export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const fx = await fixture();
  if (fx) return fx.find((p) => p.slug === slug) ?? null;
  return client.fetch<Post | null>(`*[${VISIBLE} && slug.current == $slug][0]{ ${FULL} }`, { slug });
});

/** Related posts: same category first, then the newest. */
export function relatedPosts(all: PostSummary[], current: PostSummary, n = 3): PostSummary[] {
  const others = all.filter((p) => p._id !== current._id);
  const same = others.filter((p) => p.category && p.category._id === current.category?._id);
  const rest = others.filter((p) => !same.includes(p));
  return [...same, ...rest].slice(0, n);
}

/* ---------- images ---------- */

/** Sanity CDN address at the requested size (automatic WebP/AVIF, cropped around the hotspot). */
export function imageSrc(img: SanityImage | undefined, width: number, height?: number): string | undefined {
  if (!img?.asset) return undefined;
  let b = builder.image(img).width(width).auto("format").quality(80);
  if (height) b = b.height(height).fit("crop");
  return b.url();
}

export function imageSrcSet(img: SanityImage | undefined, widths: number[]): string | undefined {
  if (!img?.asset) return undefined;
  return widths.map((w) => `${imageSrc(img, w)} ${w}w`).join(", ");
}

export function imageDims(img: SanityImage | undefined): { width: number; height: number } | null {
  const d = img?.asset?.metadata?.dimensions;
  return d ? { width: d.width, height: d.height } : null;
}
