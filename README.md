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

Each section of the page has its own file in `components/`, in page order in `app/page.tsx`.

## Deploy

The production site is [babadi-sushi-roan.vercel.app](https://babadi-sushi-roan.vercel.app), hosted on Vercel. Pushing `main` deploys it. Locally, with the Vercel CLI linked to the project:

```bash
npx vercel          # preview
npx vercel --prod   # production
```

## Notes

- Fonts are self-hosted with `next/font`. `globals.css` refers to them by family name so glyphs the fonts lack (like →) fall back to the system font, exactly like the original site.
- The "Order online" popup (`components/OrderModal.tsx`) loads its maps only when first opened.
- The newsletter form in the footer is visual only; no email service is connected yet. Submitting it shows "Obrigado" and does not send the address anywhere.
- Footer links for TikTok, Google Maps, and Gift cards point at `#` until real URLs exist.
- The Hawaii News Now player is the official Arc embed. On localhost it can fail with a CORS error when the same browser has already loaded it from another localhost port; it is their CDN caching the allowed origin, not a bug in the site.
