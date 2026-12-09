import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandImage from "@/components/BrandImage";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { OrderButton, OrderProvider } from "@/components/OrderModal";
import PostCard from "@/components/PostCard";
import { INSTAGRAM, SITE_URL } from "@/data/site";
import { clip, formatDate, isoDate, jsonLdHtml, readingMinutes } from "@/lib/format";
import { inlineBlocks, renderBody } from "@/lib/portable";
import { getPost, getPosts, imageSrc, relatedPosts, type Post } from "@/lib/sanity";

// Each post is cached and rebuilt hourly. A new slug is built on its first
// visit; a slug that does not exist returns a 404.
export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const fallbackImage = { url: "/img/4.jpg", width: 1120, height: 1400 };

function updatedDate(post: Post): string | undefined {
  return post.updatedAt && post.updatedAt > post.publishedAt ? post.updatedAt : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const title = post.seoTitle || clip(post.title, 60);
  const description = post.seoDescription || clip(post.excerpt, 160);
  const image = imageSrc(post.mainImage, 1200, 630);
  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: post.mainImage?.alt || post.title }]
    : [fallbackImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: "Babadi Sushi",
      locale: "en_US",
      title,
      description,
      publishedTime: isoDate(post.publishedAt),
      modifiedTime: isoDate(updatedDate(post) || post.publishedAt),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { html, toc, text } = renderBody(post.body);
  const tldr = inlineBlocks(post.tldr);
  const faq = (post.faq || []).filter((f) => f.question && f.answer);
  const updated = updatedDate(post);
  const minutes = readingMinutes(text.length);
  const all = await getPosts();
  const related = relatedPosts(all, post, 3);
  const relatedTitle =
    post.category && related.some((p) => p.category?._id === post.category?._id)
      ? `More on ${post.category.title}`
      : "Keep reading";
  const cover = imageSrc(post.mainImage, 1600, 900);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const org = { "@type": "Organization", name: "Babadi Sushi", url: SITE_URL };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription || clip(post.excerpt, 160),
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "en-US",
      datePublished: isoDate(post.publishedAt),
      dateModified: isoDate(updated || post.publishedAt),
      image: [imageSrc(post.mainImage, 1200, 630) || `${SITE_URL}${fallbackImage.url}`],
      ...(post.category ? { articleSection: post.category.title } : {}),
      ...(post.focusKeyword ? { keywords: post.focusKeyword } : {}),
      // No author in the Studio yet: credit the business, never a made-up person.
      author: post.author
        ? { "@type": "Person", name: post.author.name, ...(post.author.role ? { jobTitle: post.author.role } : {}) }
        : org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    ...(faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <OrderProvider>
      <Nav home={false} hasBlog />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
        <article>
          <header className="bl-post-head wrap">
            <div className="bl-col">
              <Link href="/blog" className="bl-back">
                <span aria-hidden="true">←</span> All posts
              </Link>
              {post.category && (
                <p>
                  <span className="bl-tag">{post.category.title}</span>
                </p>
              )}
              <h1>{post.title}</h1>
              <p className="bl-lead">{post.excerpt}</p>
              <dl className="bl-meta">
                {post.author && (
                  <div>
                    <dt>By</dt>
                    <dd>
                      {post.author.name}
                      {post.author.role && <span>, {post.author.role}</span>}
                    </dd>
                  </div>
                )}
                <div>
                  <dt>Published</dt>
                  <dd>
                    <time dateTime={isoDate(post.publishedAt)}>{formatDate(post.publishedAt)}</time>
                  </dd>
                </div>
                {updated && (
                  <div>
                    <dt>Updated</dt>
                    <dd>
                      <time dateTime={isoDate(updated)}>{formatDate(updated)}</time>
                    </dd>
                  </div>
                )}
                <div>
                  <dt>Read time</dt>
                  <dd>{minutes} min</dd>
                </div>
              </dl>
              {cover && (
                <figure className="bl-cover">
                  <Image
                    src={cover}
                    alt={post.mainImage?.alt || ""}
                    width={1600}
                    height={900}
                    preload
                    sizes="(max-width: 1100px) 92vw, 1040px"
                  />
                </figure>
              )}
            </div>
          </header>

          <div className="bl-post wrap">
            <div className="bl-col">
              <div className="bl-text">
                {tldr.length > 0 && (
                  <aside className="bl-tldr" aria-labelledby="quick-answer">
                    <p id="quick-answer" className="mono">
                      Quick answer
                    </p>
                    <ul>
                      {tldr.map((item, i) => (
                        <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                    </ul>
                  </aside>
                )}

                {toc.length > 2 && (
                  <details className="bl-toc">
                    <summary>In this post</summary>
                    <ol>
                      {toc.map((t) => (
                        <li key={t.id}>
                          <a href={`#${t.id}`}>{t.text}</a>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}

                <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />

                <aside className="bl-cta" aria-labelledby="hungry">
                  <BrandImage className="bl-plum" src="/img/brand/Plumeria9.svg" width={58} height={59} />
                  <p className="mono">Two trucks · North Shore</p>
                  <p id="hungry" className="bl-cta__title">
                    Hungry yet?
                  </p>
                  <p>
                    {post.ctaOferta ||
                      "Find us at our trucks in Haleʻiwa and Kahuku, order online, or send us a DM on Instagram."}
                  </p>
                  <div className="ctas">
                    <OrderButton className="btn btn-paper" />
                    <a className="btn btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener">
                      DM us on Instagram →
                    </a>
                  </div>
                </aside>

                {faq.length > 0 && (
                  <section className="bl-faq" aria-labelledby="faq">
                    <h2 id="faq">Frequently asked questions</h2>
                    {faq.map((f) => (
                      <details key={f._key || f.question}>
                        <summary>{f.question}</summary>
                        <p>{f.answer}</p>
                      </details>
                    ))}
                  </section>
                )}
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="bl-rel" aria-labelledby="keep-reading">
            <div className="wrap">
              <div className="bl-col">
                <h2 id="keep-reading">{relatedTitle}</h2>
                <div className="bl-grid">
                  {related.map((p) => (
                    <PostCard key={p._id} post={p} heading="h3" />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer home={false} hasBlog />
    </OrderProvider>
  );
}
