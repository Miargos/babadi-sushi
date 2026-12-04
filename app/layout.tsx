import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, DM_Sans, Space_Mono, Yellowtail } from "next/font/google";
import "./globals.css";

// Fonts are self-hosted by next/font. globals.css refers to them by family name
// (e.g. "Space Mono") so missing glyphs like → fall back to the system font,
// exactly as on the original static site.

const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--font-dela", display: "swap" });
const dmSans = DM_Sans({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono", display: "swap" });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail", display: "swap" });

export const metadata: Metadata = {
  title: "Babadi Sushi · Brazilian Style Sushi · North Shore, Oʻahu",
  description:
    "Babadi Sushi: Brazilian style sushi food trucks in Kahuku and Haleʻiwa, on Oʻahu's North Shore. Fried sushi rolls, uramaki, nigiri, temaki and dessert sushi.",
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
      <body>{children}</body>
    </html>
  );
}
