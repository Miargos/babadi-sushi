import Script from "next/script";
import BrandImage from "./BrandImage";
import Photo from "./Photo";

const VIDEO_ID = "42769b1a-6729-4c13-8951-817671a79335";

export default function Press() {
  return (
    <section className="press wrap">
      <div className="press-grid">
        <div className="rv">
          <figure className="press-video">
            {/* The still that used to be this frame's CSS background. */}
            <Photo src="/img/5.jpg" alt="" fill sizes="(max-width: 980px) 92vw, 46vw" />
            {/* Official Hawaii News Now (Arc "powa") player; the boot script finds this div and mounts the video. */}
            <div
              className="powa"
              id={`powa-${VIDEO_ID}`}
              data-org="gray"
              data-env="prod"
              data-uuid={VIDEO_ID}
              data-aspect-ratio="0.562"
              data-api="prod"
            />
          </figure>
          <Script src="https://gray.video-player.arcpublishing.com/prod/powaBoot.js?org=gray" strategy="lazyOnload" />
          <p className="mono press-cap">
            ▶ What’s Cooking: Brazilian style sushi on Oʻahu’s North Shore ·{" "}
            <a href="https://www.hawaiinewsnow.com/2026/03/07/whats-cooking-brazilian-style-sushi-north-shore/" target="_blank" rel="noopener">
              Hawaii News Now ↗
            </a>
          </p>
        </div>
        <div className="rv">
          <p className="mono">As seen on</p>
          <h2 style={{ marginTop: 14 }}>
            Local TV, local press & <em>lots of locals.</em>
          </h2>
          <BrandImage className="wave" src="/img/brand/Wave1.svg" width={408} height={30} />
          <blockquote>
            “Babadi Sushi brings Brazilian sushi to Oʻahu&apos;s North Shore”
            <cite className="mono">
              <a href="https://alohastatedaily.com/2026/01/29/babadi-sushi-brings-brazilian-sushi-to-oahus-north-shore" target="_blank" rel="noopener">
                Aloha State Daily, 2026
              </a>
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
