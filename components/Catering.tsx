import { INSTAGRAM } from "@/data/site";

type Pkg = {
  theme?: "pink" | "dark";
  plumeria: string;
  img: string;
  alt: string;
  position?: string;
  kicker: string;
  name: string;
  price: string;
  unit: string;
  items: string[];
};

const packages: Pkg[] = [
  {
    plumeria: "Plumeria15",
    img: "/img/cat-small.jpg",
    alt: "Box of seared ahi and salmon rolls",
    position: "center 85%",
    kicker: "Platter · 10–12 people",
    name: "Small Kine",
    price: "$199",
    unit: "104 pcs",
    items: [
      "24 nigiri: ahi & salmon",
      "3 deep fried rolls: Waimea, Sunset, Lanis",
      "7 uramaki: Eat Your Greens, Rio, Ubatuba, Cali Special, Double Z, Jade, Dragon",
    ],
  },
  {
    theme: "pink",
    plumeria: "Plumeria13",
    img: "/img/cat-dakine.jpg",
    alt: "Wooden trays full of assorted rolls",
    kicker: "Platter · 25–30 people",
    name: "Dakine",
    price: "$669",
    unit: "364 pcs",
    items: ["50 nigiri: ahi & salmon", "25 The Bomb + 25 sake maki", "8 deep fried rolls · 22 uramaki", "3 banana dessert rolls"],
  },
  {
    plumeria: "Plumeria16",
    img: "/img/cat-buffet.jpg",
    alt: "Rows of sushi on a buffet table",
    kicker: "Buffet · min. 16 people",
    name: "Buffet Style",
    price: "$50",
    unit: "per person · 12 pcs each",
    items: [
      "Classic & supreme rolls + nigiri",
      "Soy, wasabi, ginger, chopsticks, plates & napkins included",
      "Add Chef's Special plates & secret menu",
      "Book at least 74 hours ahead",
    ],
  },
  {
    theme: "dark",
    plumeria: "Plumeria6",
    img: "/img/cat-chef.jpg",
    alt: "The two chefs holding a plate of fried rolls",
    position: "center 3%",
    kicker: "Private chef · up to 20 guests",
    name: "Private Chef",
    price: "Custom",
    unit: "quote",
    items: [
      "6 courses: sushi, sashimi, seasonal & signature creations",
      "Chef intros and plating at your event",
      "Ingredients, chef & service staff included",
      "50% deposit · travel fee may apply",
    ],
  },
];

const Leaf = ({ style }: { style: React.CSSProperties }) => (
  <svg className="leaf" style={style} aria-hidden="true">
    <use href="#leaf" />
  </svg>
);

export default function Catering() {
  return (
    <section className="catering" id="catering">
      <Leaf style={{ width: 620, left: -180, top: -160, transform: "rotate(-30deg)" }} />
      <Leaf style={{ width: 520, right: -160, bottom: -200, transform: "rotate(150deg)" }} />
      <div className="wrap">
        <div className="cat-intro">
          <div className="cat-photos rv">
            <figure className="k1">
              <img src="/img/11.jpg" alt="The Babadi crew behind a long table of rolls at a catered party" style={{ objectPosition: "center 60%" }} />
            </figure>
            <figure className="k2">
              <img src="/img/14.jpg" alt="Torching rolls at a night event" />
            </figure>
          </div>
          <div className="rv">
            <h2>
              We bring the <em>party</em> rolls.
            </h2>
            <img className="wave" src="/img/brand/Wave1.svg" alt="" aria-hidden="true" />
            <p>
              Weddings, birthdays, corporate events and private dinners all over Oʻahu. Platters to pick up, a full sushi
              buffet, or our chefs rolling and torching live at your event.
            </p>
            <div className="chips">
              {["Weddings", "Private parties", "Corporate", "Private chef", "Veggie & GF on request"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <a href={INSTAGRAM} target="_blank" rel="noopener" className="btn btn-pink">
              Message us for a quote →
            </a>
          </div>
        </div>

        <div className="pkgs">
          {packages.map((p) => (
            <article key={p.name} className={`pkg${p.theme ? ` ${p.theme}` : ""} rv`}>
              <img className="pkg-plum" src={`/img/brand/${p.plumeria}.svg`} alt="" aria-hidden="true" />
              <figure>
                <img src={p.img} alt={p.alt} style={p.position ? { objectPosition: p.position } : undefined} />
              </figure>
              <div className="pkg-body">
                <p className="mono">{p.kicker}</p>
                <h3>{p.name}</h3>
                <p className="pkg-price">
                  {p.price} <span className="mono">{p.unit}</span>
                </p>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
