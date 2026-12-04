export const INSTAGRAM = "https://www.instagram.com/babadisushi/";

export type Truck = {
  id: "haleiwa" | "kahuku";
  label: string;
  name: string;
  address: React.ReactNode;
  shortAddress: string;
  hoursDays: string;
  hoursTime: string;
  hoursShort: string;
  phone: string;
  tel: string;
  orderUrl: string;
  mapEmbed: string;
  directions: string;
  plumeria: string;
  /** Photo of the spot, shown at the top of the "Which truck?" popup card. */
  photo: { src: string; alt: string; position?: string };
};

export const trucks: Truck[] = [
  {
    id: "haleiwa",
    label: "Truck 01",
    name: "Haleʻiwa",
    address: (
      <>
        66-236 Kamehameha Hwy
        <br />
        Haleʻiwa, HI 96712
      </>
    ),
    shortAddress: "66-236 Kamehameha Hwy",
    hoursDays: "Open daily",
    hoursTime: "11am – 8pm",
    hoursShort: "Open daily · 11am – 8pm",
    phone: "(808) 420-3711",
    tel: "+18084203711",
    orderUrl: "https://babadi-sushi-haleiwa-hi.cloveronline.com/",
    mapEmbed: "https://maps.google.com/maps?q=66-236+Kamehameha+Hwy,+Haleiwa,+HI+96712&z=15&output=embed",
    directions: "https://www.google.com/maps/search/?api=1&query=66-236+Kamehameha+Hwy+Haleiwa+HI+96712",
    plumeria: "/img/brand/Plumeria9.svg",
    photo: { src: "/img/truck-sunset.jpg", alt: "The Babadi Sushi truck in Haleʻiwa with purple umbrellas and picnic tables", position: "center 60%" },
  },
  {
    id: "kahuku",
    label: "Truck 02",
    name: "Kahuku",
    address: (
      <>
        At the <b>Kahuku Sugar Mill</b>
        <br />
        Kahuku, North Shore of Oʻahu
      </>
    ),
    shortAddress: "Kahuku Sugar Mill",
    hoursDays: "Mon – Sat",
    hoursTime: "12pm – 8pm",
    hoursShort: "Mon – Sat · 12pm – 8pm",
    phone: "(808) 909-6922",
    tel: "+18089096922",
    orderUrl: "https://babadi-sushi-kahuku.cloveronline.com/",
    mapEmbed: "https://maps.google.com/maps?q=Kahuku+Sugar+Mill,+Kahuku,+HI&z=15&output=embed",
    directions: "https://www.google.com/maps/search/?api=1&query=Kahuku+Sugar+Mill+Kahuku+HI",
    plumeria: "/img/brand/Plumeria12.svg",
    photo: { src: "/img/kahuku-mill.jpg", alt: "The Kahuku Sugar Mill sign under palm trees", position: "center 92%" },
  },
];
