import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { OrderProvider } from "@/components/OrderModal";
import PostCard from "@/components/PostCard";
import { INSTAGRAM, SITE_URL } from "@/data/site";
import { jsonLdHtml } from "@/lib/format";
import { getPosts } from "@/lib/sanity";

// A post published in the Studio shows up here within an hour, no redeploy.
export const revalidate = 3600;

const title = "Babadi Sushi Blog · Brazilian Style Sushi on the North Shore";
const description =
  "Stories from the Babadi Sushi trucks in Haleʻiwa and Kahuku: Brazilian style sushi, hot rolls, dessert sushi and life on Oʻahu's North Shore.";
const ogImage = {
  url: "/img/4.jpg",
  width: 1120,
  height: 1400,
  alt: "Plates of hot rolls and tuna rolls held up in front of the Babadi Sushi truck",
};

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  return {
    title,
    description,
    alternates: { canonical: "/blog" },
    // Until the first post, the page exists but stays out of Google.
    ...(posts.length ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: "website",
      url: "/blog",
      siteName: "Babadi Sushi",
      locale: "en_US",
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}

export default async function BlogIndex() {
  const posts = await getPosts();
  const hasBlog = posts.length > 0;
  const jsonLd = hasBlog
    ? {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: title,
        description,
        url: `${SITE_URL}/blog`,
        inLanguage: "en-US",
        publisher: { "@type": "Organization", name: "Babadi Sushi", url: SITE_URL },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug}`,
          datePublished: p.publishedAt,
          ...(p.updatedAt && p.updatedAt > p.publishedAt ? { dateModified: p.updatedAt } : {}),
        })),
      }
    : null;

  return (
    <OrderProvider>
      <Nav home={false} hasBlog={hasBlog} />
      <main>
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />}
        <section className="bl-head wrap">
          <p className="mono">The Babadi blog</p>
          <h1>
            Stories from the <span className="script">truck</span>
          </h1>
          <p className="bl-head__lead">
            Brazilian style sushi, hot rolls and life on the North Shore, from our trucks in Haleʻiwa and Kahuku.
          </p>
        </section>

        <section className="bl-list wrap" aria-label="Posts">
          {hasBlog ? (
            <div className="bl-grid">
              {posts.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          ) : (
            <div className="bl-empty">
              <h2>First stories are on the way</h2>
              <p>Meanwhile, take a look at the menu or say aloha on Instagram.</p>
              <div className="ctas">
                <a className="btn btn-pink" href={INSTAGRAM} target="_blank" rel="noopener">
                  Follow on Instagram →
                </a>
                <a className="btn btn-ghost" href="/#menu">
                  See the menu
                </a>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer home={false} hasBlog={hasBlog} />
    </OrderProvider>
  );
}
