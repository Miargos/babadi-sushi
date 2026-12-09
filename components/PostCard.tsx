import Image from "next/image";
import Link from "next/link";
import { formatDate, isoDate, readingMinutes } from "@/lib/format";
import { imageSrc, type PostSummary } from "@/lib/sanity";

/** Post card (blog list and "keep reading"). The title link covers the whole card. */
export default function PostCard({ post, heading = "h2" }: { post: PostSummary; heading?: "h2" | "h3" }) {
  const src = imageSrc(post.mainImage, 960, 640);
  const H = heading;
  return (
    <article className="bl-card">
      <div className="bl-card__img">
        {src && <Image src={src} alt="" fill sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 440px" />}
      </div>
      <div className="bl-card__body">
        {post.category && <p className="bl-tag">{post.category.title}</p>}
        <H className="bl-card__title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </H>
        <p className="bl-card__text">{post.excerpt}</p>
        <p className="mono bl-card__meta">
          <time dateTime={isoDate(post.publishedAt)}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          {readingMinutes(post.readingChars)} min read
        </p>
      </div>
    </article>
  );
}
