import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getPosts } from "@/lib/sanity";

// Rebuilt hourly so new blog posts get in without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
  const posts = await getPosts();
  if (!posts.length) return home; // an empty blog stays out of the sitemap
  return [
    ...home,
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updatedAt && p.updatedAt > p.publishedAt ? p.updatedAt : p.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
