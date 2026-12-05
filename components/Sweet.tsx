import BrandImage from "./BrandImage";
import Photo from "./Photo";

export default function Sweet() {
  return (
    <section className="sweet" id="sweet">
      <BrandImage className="deco" src="/img/brand/Plumeria16.svg" width={74} height={69} style={{ width: 150, right: "4%", top: "6%", rotate: "18deg" }} />
      <BrandImage className="deco" src="/img/brand/Plumeria17.svg" width={80} height={69} style={{ width: 110, left: "3%", bottom: "7%", rotate: "-20deg" }} />
      <div className="wrap">
        <div className="rv">
          <p className="mono">Save room</p>
          <h2>
            Dessert sushi.<span className="script">Yes, really.</span>
          </h2>
          <p>
            Banana rolled up, fried golden, tossed in cinnamon sugar and topped with Nutella or doce de leite. The
            sweetest Brazilian idea since brigadeiro. Ask any kid on the North Shore.
          </p>
          <p style={{ marginTop: 14 }}>
            <b>For events:</b> try the <b>Romeu & Julieta</b>: cream cheese wrapped in guava, torched and finished with
            cinnamon sugar.
          </p>
          <div className="ctas">
            <a href="#visit" className="btn btn-paper">
              Come try it →
            </a>
          </div>
        </div>
        <div className="sweet-grid rv">
          <figure className="s1">
            <Photo src="/img/8.jpg" alt="A kid with chocolate on his face holding dessert sushi" fill sizes="(max-width: 720px) 46vw, 24vw" />
          </figure>
          <figure className="s2">
            <Photo src="/img/21.jpg" alt="Dessert sushi with Nutella on a wooden tray" fill sizes="(max-width: 720px) 46vw, 22vw" />
          </figure>
          <figure className="s3">
            <Photo src="/img/22.jpg" alt="Nutella and doce de leite over cinnamon sugar" fill sizes="(max-width: 720px) 46vw, 22vw" />
          </figure>
        </div>
      </div>
    </section>
  );
}
