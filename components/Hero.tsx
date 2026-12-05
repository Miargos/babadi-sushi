import { Fragment } from "react";
import BrandImage from "./BrandImage";
import Photo from "./Photo";
import { OrderButton } from "./OrderModal";

export default function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-grid">
        <div className="hero-copy rv">
          <h1>
            Sushi with a <em>Brazilian</em> accent, rolled on the North Shore.
          </h1>
          <p>
            Crispy hot rolls, cream cheese, fresh salmon and tropical fruit, the way we grew up eating it in Brazil,
            made with aloha on the North Shore.
          </p>
          <div className="ctas">
            <OrderButton />
            <a href="#menu" className="btn btn-ghost">
              See the menu
            </a>
          </div>
        </div>
        <div className="collage rv">
          <BrandImage className="hero-tail hero-flower" src="/img/brand/Plumeria18.svg" width={121} height={140} />
          <figure className="c1">
            <Photo
              src="/img/4.jpg"
              alt="Plates of hot rolls and tuna rolls held up in front of the Babadi Sushi truck"
              fill
              lcp
              sizes="(max-width: 720px) 70vw, 36vw"
            />
          </figure>
          <figure className="c2">
            <Photo
              src="/img/window-handoff.jpg"
              alt="Handing two boats of sushi from the Babadi Sushi truck window with a shaka"
              fill
              sizes="(max-width: 720px) 55vw, 28vw"
              style={{ objectPosition: "center 40%" }}
            />
          </figure>
          <figure className="c3">
            <Photo
              className="film"
              src="/img/20.jpg"
              alt="Eating a hot roll at the beach"
              fill
              sizes="(max-width: 720px) 48vw, 22vw"
              style={{ objectPosition: "center 72%" }}
            />
          </figure>
          <div className="sticker">
            <div>
              Made with<span>aloha</span>& saudade
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const words = ["ALOHA", "OBRIGADO", "HOT ROLL", "MAHALO", "BORA COMER", "GUARANÁ"];

export function Marquee() {
  const row = (
    <span>
      {words.map((w) => (
        <Fragment key={w}>
          {w}
          <i />
        </Fragment>
      ))}
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {row}
        {row}
      </div>
    </div>
  );
}
