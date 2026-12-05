import { INSTAGRAM } from "@/data/site";
import BrandImage from "./BrandImage";
import Photo from "./Photo";

type Tile =
  | { kind: "photo"; src: string; alt: string; size?: "tall" | "wide"; position?: string; film?: boolean }
  | { kind: "logo" }
  | { kind: "flower" }
  | { kind: "bora" };

/** Order matters: the grid fills densely in this sequence. */
const tiles: Tile[] = [
  { kind: "photo", src: "/img/24.jpg", alt: "Eating a roll in front of the mountains", size: "tall", film: true },
  { kind: "logo" },
  { kind: "photo", src: "/img/23.jpg", alt: "Hot rolls and a cold beer under tropical leaves", size: "tall" },
  { kind: "photo", src: "/img/platters.jpg", alt: "Wooden platters of nigiri, seared sushi and salmon gunkan", position: "center 45%" },
  { kind: "flower" },
  { kind: "photo", src: "/img/guarana-shirt.jpg", alt: "Holding two cans of Guaraná Antarctica", position: "center 40%", film: true },
  { kind: "photo", src: "/img/spread.jpg", alt: "Table spread of rolls, nigiri and fried sushi on wooden plates" },
  { kind: "bora" },
  { kind: "photo", src: "/img/dragon-leaves.jpg", alt: "Avocado dragon roll with eel sauce and crispy onion under tropical leaves", position: "center 72%" },
  { kind: "photo", src: "/img/6.jpg", alt: "A box of salmon nigiri" },
  { kind: "photo", src: "/img/truck-sunset.jpg", alt: "The Babadi Sushi truck with purple umbrellas and picnic tables under bougainvillea", size: "wide", position: "center 44%" },
  { kind: "photo", src: "/img/9.jpg", alt: "Tuna roll and avocado fries on a plate", position: "center 55%" },
];

function TileView({ t }: { t: Tile }) {
  switch (t.kind) {
    case "logo":
      return (
        <div className="tile wide t-word rv">
          <BrandImage src="/img/brand/Logo2.svg" alt="Babadi Sushi logo" width={379} height={300} />
        </div>
      );
    case "flower":
      return (
        <div className="tile t-aqua rv">
          <BrandImage src="/img/brand/Plumeria18.svg" width={121} height={140} />
        </div>
      );
    case "bora":
      return (
        <div className="tile t-pink rv">
          <b>
            Bora
            <br />
            comer?
          </b>
          <span className="mono" style={{ marginTop: 8 }}>
            Let&apos;s eat!
          </span>
        </div>
      );
    default:
      return (
        <div className={`tile${t.size ? ` ${t.size}` : ""} rv`}>
          <Photo
            className={t.film ? "film" : undefined}
            src={t.src}
            alt={t.alt}
            fill
            sizes={t.size === "wide" ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 720px) 50vw, 25vw"}
            style={t.position ? { objectPosition: t.position } : undefined}
          />
        </div>
      );
  }
}

export default function Gallery() {
  return (
    <section className="gallery" aria-label="Gallery">
      <div className="gal-head">
        <div>
          <h2>
            Life on the <span className="script">North Shore</span>
          </h2>
          <BrandImage className="wave" src="/img/brand/Wave1.svg" width={408} height={30} />
        </div>
        <a href={INSTAGRAM} target="_blank" rel="noopener" className="btn btn-aqua">
          Follow @babadisushi →
        </a>
      </div>
      <div className="tiles">
        {tiles.map((t, i) => (
          <TileView key={i} t={t} />
        ))}
      </div>
    </section>
  );
}
