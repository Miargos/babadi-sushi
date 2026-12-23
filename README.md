# Babadi Sushi (Next.js)

The Babadi Sushi site, built with Next.js (App Router, TypeScript). It replaces the static `../babadi-sushi/index.html`, which is kept as a reference.

## Run it

Needs [Node.js](https://nodejs.org) 20.9 or newer. From this folder:

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # production build
npm start        # serve the production build
```

## Where things live

| What | File |
| --- | --- |
| Menu: dishes, prices, photos, the 3 category cards | `data/menu.ts` |
| Trucks: addresses, hours, phones, order links, maps | `data/site.tsx` |
| Catering packages | `components/Catering.tsx` (`packages` list at the top) |
| Gallery photos and their order | `components/Gallery.tsx` (`tiles` list at the top) |
| All styles | `app/globals.css` |
| Fonts, page title, SEO description | `app/layout.tsx` |
| Images, video, brand SVGs | `public/img/` |
| Blog pages and Sanity client | `app/blog/`, `lib/` |

Each section of the page has its own file in `components/`, in page order in `app/page.tsx`.

## Blog

`/blog` and `/blog/<slug>` read posts from Sanity (project `egn3vvun`, dataset `production`, public, no token). Write and publish in the Studio at [babadisushi.sanity.studio](https://babadisushi.sanity.studio); posts are written in English.

- A published post shows up on the site within an hour (`revalidate = 3600`), no redeploy needed. Drafts and posts dated in the future stay hidden.
- While there are no posts, `/blog` exists but is `noindex`, stays out of the sitemap, and the Blog link is hidden in the nav and footer. The first post turns all three on.
- Code: `lib/sanity.ts` (queries and image URLs), `lib/portable.ts` (post body to HTML), `app/blog/`, `components/PostCard.tsx`; styles in `app/blog/blog.css`, loaded only on blog pages.
- The Studio schema is managed from the Miargos Sanity account, not from this repo.
- To preview posts locally without publishing: `BLOG_FIXTURE=path/to/posts.json npm run build` (a JSON list in the shape of `Post` in `lib/sanity.ts`). Keep the fixture outside the repo.

## Deploy

The production site is [babadisushi.com](https://babadisushi.com) (`www` redirects there), hosted on Vercel; [babadi-sushi-roan.vercel.app](https://babadi-sushi-roan.vercel.app) serves the same deployment. `SITE_URL` in `data/site.tsx` is the address used in canonical links, Open Graph, JSON-LD, the sitemap and robots.txt. Pushing `main` deploys it. Locally, with the Vercel CLI linked to the project:

```bash
npx vercel          # preview
npx vercel --prod   # production
```

## Notes

- The Google tag (`GTM-TZKQN89D`) is installed once in the root layout `<head>` via `components/GoogleTag.tsx`, so every page gets a single copy.
- Fonts are self-hosted with `next/font`. `globals.css` refers to them by family name so glyphs the fonts lack (like →) fall back to the system font, exactly like the original site.
- The "Order online" popup (`components/OrderModal.tsx`) loads its maps only when first opened.
- The newsletter form in the footer is visual only; no email service is connected yet. Submitting it shows "Obrigado" and does not send the address anywhere.
- Footer links for TikTok, Google Maps, and Gift cards point at `#` until real URLs exist.
- The Hawaii News Now player is the official Arc embed. On localhost it can fail with a CORS error when the same browser has already loaded it from another localhost port; it is their CDN caching the allowed origin, not a bug in the site.
