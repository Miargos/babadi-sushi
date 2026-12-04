/**
 * The full Babadi Sushi menu. Edit prices, dishes and photos here.
 * Photos live in /public/img/menu.
 */

export type Dish = {
  name: string;
  desc?: string;
  price: string;
  thumb?: string;
  veggie?: boolean;
};

export type Group = {
  title: string;
  sub?: string;
  dishes: Dish[];
};

export type Featured = { img: string; name: string; note: string; price: string };

export type MenuTab = {
  id: "hot" | "rolls" | "snacks";
  number: string;
  kicker: string;
  title: [string, string];
  from: string;
  theme: "cream" | "dark" | "aqua";
  poster: { src: string; alt: string; position?: string };
  featured: Featured[];
  /** Single full-width group (the fried rolls tab) or two columns of groups. */
  groups?: Group[];
  columns?: Group[][];
};

const m = (file: string) => `/img/menu/${file}.jpg`;

export const menuTabs: MenuTab[] = [
  {
    id: "hot",
    number: "01",
    kicker: "Fan favorite",
    title: ["Fried", "rolls"],
    from: "From $12.50",
    theme: "cream",
    poster: { src: "/img/19.jpg", alt: "A crispy hot roll held with chopsticks" },
    featured: [
      { img: m("fresh-air"), name: "Fresh Air", note: "Salmon & cream cheese", price: "$13.50" },
      { img: m("haleiwa"), name: "Haleʻiwa", note: "Ahi & cream cheese", price: "$14.00" },
      { img: m("waimea"), name: "Waimea", note: "Ahi, salmon & cream cheese", price: "$16.00" },
      { img: m("venice"), name: "Venice", note: "Crab, cucumber & avocado", price: "$12.50" },
    ],
    groups: [
      {
        title: "Deep fried sushi rolls · 8pc",
        sub: "Panko crusted, topped with green onion and unagi sauce.",
        dishes: [
          { name: "Fresh Air", desc: "Salmon and cream cheese.", price: "$13.50", thumb: m("fresh-air") },
          { name: "Haleʻiwa", desc: "Ahi and cream cheese.", price: "$14.00", thumb: m("haleiwa") },
          { name: "Venice", desc: "Imitation crab, cucumber and avocado.", price: "$12.50", thumb: m("venice") },
          { name: "Sunset", desc: "Ahi and spicy mayo.", price: "$14.00", thumb: m("sunset") },
          { name: "Lanis", desc: "Ahi and avocado.", price: "$15.00", thumb: m("lanis") },
          { name: "Waimea", desc: "Ahi, salmon and cream cheese.", price: "$16.00", thumb: m("waimea") },
        ],
      },
    ],
  },
  {
    id: "rolls",
    number: "02",
    kicker: "Uramaki & nigiri",
    title: ["Rolls &", "nigiri"],
    from: "From $6",
    theme: "dark",
    poster: { src: m("lanai"), alt: "Salmon maki rolls on a wooden plate", position: "center 55%" },
    featured: [
      { img: m("dragon"), name: "Dragon Roll", note: "Shrimp tempura, avocado", price: "$18.00" },
      { img: m("double-z"), name: "Double Z", note: "Fried spicy ahi, raw ahi", price: "$18.00" },
      { img: m("ubatuba-on-fire"), name: "Ubatuba on Fire", note: "Shrimp tempura, spicy honey", price: "$18.00" },
      { img: m("jade"), name: "Jade The Special", note: "Seared spicy salmon", price: "$18.00" },
    ],
    columns: [
      [
        {
          title: "Uramaki · Classic",
          sub: "Rice and sesame seeds on the outside · 8pc",
          dishes: [
            { name: "Eat Your Greens", desc: "Avocado and cucumber.", price: "$10.00", thumb: m("eat-your-greens"), veggie: true },
            { name: "Alaska", desc: "Salmon and avocado.", price: "$12.00", thumb: m("alaska") },
            { name: "Rio de Janeiro", desc: "Ahi and avocado.", price: "$13.50", thumb: m("rio-de-janeiro") },
            { name: "California", desc: "Imitation crab, avocado and cucumber.", price: "$11.00", thumb: m("california") },
            { name: "Ubatuba", desc: "Salmon and cream cheese.", price: "$10.00", thumb: m("ubatuba") },
          ],
        },
        {
          title: "Uramaki · Aloha",
          dishes: [
            { name: "San Francisco", desc: "Ahi, cucumber, imitation crab and spicy mayo.", price: "$15.00", thumb: m("san-francisco") },
            { name: "The Garden", desc: "Avocado, cucumber, arugula and sun-dried tomato. Avocado and sprouts on top.", price: "$16.00", thumb: m("the-garden"), veggie: true },
            { name: "Chicago", desc: "Spicy imitation crab and avocado. Ahi on top.", price: "$16.00", thumb: m("chicago") },
            { name: "North Shore", desc: "Imitation crab, salmon, cucumber and cream cheese. Avocado on top.", price: "$16.00", thumb: m("north-shore") },
            { name: "Cali Special", desc: "Crab, avocado and cucumber. Seared garlic salmon on top.", price: "$16.00", thumb: m("cali-special") },
          ],
        },
        {
          title: "Uramaki · Supreme",
          dishes: [
            { name: "Double Z", desc: "Deep fried spicy ahi inside. Raw ahi, spicy mayo and unagi sauce on top.", price: "$18.00", thumb: m("double-z") },
            { name: "Ubatuba on Fire", desc: "Shrimp tempura and cream cheese. Salmon and spicy honey on top.", price: "$18.00", thumb: m("ubatuba-on-fire") },
            { name: "Jade The Special", desc: "Ahi, cucumber and cream cheese. Seared spicy salmon on top.", price: "$18.00", thumb: m("jade") },
            { name: "Dragon Roll", desc: "Shrimp tempura and cucumber. Avocado, spicy mayo, unagi sauce and crispy onions on top.", price: "$18.00", thumb: m("dragon") },
          ],
        },
      ],
      [
        {
          title: "Nigiri · 2pc",
          dishes: [
            { name: "Salmon", price: "$6.00", thumb: m("nigiri-salmon") },
            { name: "Seared Garlic Salmon", price: "$6.50", thumb: m("nigiri-seared-garlic-salmon") },
            { name: "Seared Spicy Salmon", price: "$6.50", thumb: m("nigiri-seared-spicy-salmon") },
            { name: "Ahi", price: "$7.00", thumb: m("nigiri-ahi") },
            { name: "Seared Garlic Ahi", price: "$7.50", thumb: m("nigiri-seared-garlic-ahi") },
            { name: "Seared Spicy Ahi", price: "$7.50", thumb: m("nigiri-seared-spicy-ahi") },
            { name: "Double Seared Ahi & Salmon", price: "$8.00", thumb: m("nigiri-double-seared") },
          ],
        },
        {
          title: "Sashimi",
          sub: "Slices of fresh raw fish.",
          dishes: [
            { name: "Salmon", price: "$16.50", thumb: m("sashimi-salmon") },
            { name: "Seared Salmon", price: "$16.50", thumb: m("sashimi-seared-salmon") },
            { name: "Ahi", price: "$18.00", thumb: m("sashimi-ahi") },
            { name: "Salmon & Ahi", price: "$18.00", thumb: m("sashimi-salmon-ahi") },
          ],
        },
        {
          title: "Temaki",
          dishes: [
            { name: "Fiji", desc: "Imitation crab, cucumber and avocado.", price: "$11.50", thumb: m("temaki-fiji") },
            { name: "Kauai", desc: "Salmon and cream cheese. Topped with green onions and sesame seeds.", price: "$15.50", thumb: m("temaki-kauai") },
            { name: "Mentawai", desc: "Spicy ahi and avocado. Topped with green onions and sesame seeds.", price: "$16.50", thumb: m("temaki-mentawai") },
            { name: "Molokai", desc: "Salmon, ahi and avocado. Topped with green onions and sesame seeds.", price: "$16.50", thumb: m("temaki-molokai") },
          ],
        },
        {
          title: "Hosomaki · 8pc",
          sub: "Seaweed on the outside.",
          dishes: [
            { name: "Niihau", desc: "Ahi roll.", price: "$9.00", thumb: m("niihau") },
            { name: "Lanai", desc: "Salmon roll.", price: "$9.00", thumb: m("lanai") },
            { name: "Molokini", desc: "Cucumber roll.", price: "$7.50", thumb: m("molokini"), veggie: true },
          ],
        },
      ],
    ],
  },
  {
    id: "snacks",
    number: "03",
    kicker: "Appetizers & dessert",
    title: ["Snacks &", "sweets"],
    from: "From $4",
    theme: "aqua",
    poster: { src: "/img/13.jpg", alt: "Poke nachos with red onion and spicy mayo" },
    featured: [
      { img: m("the-bomb"), name: "The Bomb", note: "Salmon & lilikoʻi jelly", price: "$8.00" },
      { img: m("spicy-heaven"), name: "Spicy Heaven", note: "Spicy ahi & pineapple jelly", price: "$12.00" },
      { img: m("avocado-tempura-4"), name: "Avocado Tempura", note: "Fried avocado, unagi sauce", price: "$7.50" },
      { img: m("banana"), name: "Banana", note: "Nutella or doce de leite", price: "$12.50" },
    ],
    columns: [
      [
        {
          title: "Appetizers",
          dishes: [
            { name: "The Bomb (2pc)", desc: "Rice wrapped in salmon with cream cheese, salmon and lilikoʻi jelly on top.", price: "$8.00", thumb: m("the-bomb") },
            { name: "Spicy Heaven (4pc)", desc: "Deep fried avocado roll with spicy ahi and pineapple jelly on top.", price: "$12.00", thumb: m("spicy-heaven") },
            { name: "Lilikoʻi Paradise (4pc)", desc: "Deep fried avocado roll with cream cheese, salmon and lilikoʻi jelly on top.", price: "$12.00", thumb: m("lilikoi-paradise") },
            { name: "Diamond Head", desc: "Deep fried salmon & cream cheese ball, unagi sauce and spicy mayo.", price: "$7.00", thumb: m("diamond-head") },
            { name: "Avocado Tempura (4 / 8pc)", desc: "Deep fried avocado slices, unagi sauce and green onion.", price: "$7.50 / 12.50", thumb: m("avocado-tempura-4"), veggie: true },
            { name: "Nacho Problem", desc: "Crispy tortilla chips with our signature guacamole, spicy ahi and crab mix. Red onions and green onions.", price: "$15.00", thumb: m("nacho-problem") },
            { name: "Octopus Karaage", desc: "Baby octopus fried until crispy, with fresh lime and your choice of sauce.", price: "$15.00", thumb: m("octopus-karaage") },
            { name: "Shrimp Tempura (4pc)", desc: "Crispy shrimp tempura with fresh lime and your choice of dressing.", price: "$10.00", thumb: m("shrimp-tempura") },
          ],
        },
      ],
      [
        {
          title: "Dessert",
          dishes: [
            { name: "Banana", desc: "Panko crusted banana coated in cinnamon sugar, topped with Nutella or doce de leite. 8pc.", price: "$12.50", thumb: m("banana") },
            { name: "Brain Freeze Bomb", desc: "Fried ice cream topped with your choice of doce de leite or Nutella.", price: "$12.50", thumb: m("brain-freeze-bomb") },
            { name: "Vanilla Ice Cream", desc: "Add Nutella or doce de leite +$2.", price: "$4.00", thumb: m("vanilla-ice-cream") },
          ],
        },
      ],
    ],
  },
];
