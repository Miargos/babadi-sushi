import Nav from "@/components/Nav";
import Hero, { Marquee } from "@/components/Hero";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Sweet from "@/components/Sweet";
import Catering from "@/components/Catering";
import Gallery from "@/components/Gallery";
import Press from "@/components/Press";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { OrderProvider } from "@/components/OrderModal";
import { getPosts } from "@/lib/sanity";

// Rebuilt hourly so the Blog link appears once the first post is published.
export const revalidate = 3600;

export default async function Home() {
  // A Sanity outage must not take the home page down: no posts, no Blog link.
  const hasBlog = (await getPosts().catch(() => [])).length > 0;
  return (
    <OrderProvider>
      {/* Shared SVG symbols (the catering background leaves). */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="leaf" viewBox="0 0 400 400">
            <path
              fill="currentColor"
              d="M200 20C96 30 22 116 30 220c6 82 64 150 150 162l16-120-40 70c-38-20-60-56-62-92l78 36-90-72c10-40 40-74 78-90l40 92-6-104c30-6 60-2 88 10l-62 96 88-58c26 26 42 60 44 96l-104 6 104 30c-12 46-46 84-92 100l-42-72 18 128C318 360 384 290 380 196 376 98 300 12 200 20z"
            />
          </symbol>
        </defs>
      </svg>

      <Nav hasBlog={hasBlog} />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Menu />
        <Sweet />
        <Catering />
        <Gallery />
        <Press />
        <Visit />
      </main>
      <Footer hasBlog={hasBlog} />
      <Reveal />
    </OrderProvider>
  );
}
