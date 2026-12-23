import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, DM_Sans, Space_Mono, Yellowtail } from "next/font/google";
import GoogleTag from "@/components/GoogleTag";
import { restaurantJsonLd, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/data/site";
import "./globals.css";

// Fonts are self-hosted by next/font. globals.css refers to them by family name
// (e.g. "Space Mono") so missing glyphs like → fall back to the system font,
// exactly as on the original static site.

const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--font-dela", display: "swap" });
const dmSans = DM_Sans({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono", display: "swap" });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Babadi Sushi",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/img/4.jpg",
        width: 1120,
        height: 1400,
        alt: "Plates of hot rolls and tuna rolls held up in front of the Babadi Sushi truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/img/4.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dela.variable} ${dmSans.variable} ${spaceMono.variable} ${yellowtail.variable}`}
    >
      <head>
        <GoogleTag />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd()).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Reveal above-the-fold blocks during HTML parse. Waiting for React
            left the headline at opacity 0 until hydration, which was the LCP. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){var n=document.querySelectorAll(".rv"),h=innerHeight||800,i,r;for(i=0;i<n.length;i++){r=n[i].getBoundingClientRect();if(r.top<h&&r.bottom>0)n[i].classList.add("in");}})();',
          }}
        />
      </body>
    </html>
  );
}
