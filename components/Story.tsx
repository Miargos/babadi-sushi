export default function Story() {
  return (
    <section className="story" id="story">
      <div className="pattern" aria-hidden="true">
        <img src="/img/brand/Logo3.svg" alt="" style={{ width: 520, left: -140, top: -40, transform: "rotate(-14deg)" }} />
        <img src="/img/brand/Logo3.svg" alt="" style={{ width: 460, right: -120, bottom: -60, transform: "rotate(18deg)" }} />
      </div>
      <div className="wrap story-grid">
        <div className="rv">
          <p className="mono" style={{ color: "var(--pink)" }}>
            Our story
          </p>
          <h2 style={{ marginTop: 14 }}>
            From a home kitchen to <em>two trucks</em> on the North Shore.
          </h2>
          <p>
            Babadi started in 2022 as a small home-delivery idea. Missing the sushi from back home, Leticia taught
            herself to roll it (YouTube tutorials included). Together with Samara, that craving became two food trucks on
            Oʻahu&apos;s North Shore, in Kahuku and Haleʻiwa.
          </p>
          <p>
            Brazilians love to give every cuisine a Brazilian twist. Ours comes fried, creamy and a little bit sweet. And
            now it has an island accent too.
          </p>
          <p className="sign">Samara & Leticia</p>
        </div>
        <div className="story-photo rv">
          <video
            src="/img/story.mp4"
            poster="/img/story-poster.jpg"
            controls
            playsInline
            preload="metadata"
            aria-label="Samara and Leticia telling the Babadi Sushi story"
          />
        </div>
        <ul className="facts rv">
          <li>
            <b>2022</b>
            <span className="mono">Started as home delivery</span>
          </li>
          <li>
            <b>2 trucks</b>
            <span className="mono">Kahuku & Haleʻiwa</span>
          </li>
          <li>
            <b>100%</b>
            <span className="mono">Brazilian style, island made</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
