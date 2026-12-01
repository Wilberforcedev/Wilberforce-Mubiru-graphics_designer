# Wilberforce Mubiru — Graphic Design Portfolio

Portfolio site for selected graphic design, visual identity, print, apparel and branded merchandise work by Wilberforce Mubiru, a graphic designer based in Kampala, Uganda.

**Live:** [wilberforce-mubiru.netlify.app](https://wilberforce-mubiru.netlify.app/)

## What's inside

- **Overview** (`/`) — introduction, selected work, career history and contact links
- **Graphics & logos** (`/graphics-and-logos`) — 20 identity, campaign, event and print projects with search and category filters
- **Branded items** (`/branded-items`) — 62 apparel, workwear, uniform and merchandise projects, including high-visibility and corporate wear
- Project previews with keyboard navigation, focus trapping, Escape-to-close, and a WhatsApp enquiry link prefilled with the selected project name and type
- Downloadable two-page PDF portfolio (`/portfolio/Wilberforce_Mubiru_Graphic_Design_Portfolio_2pg.pdf`)

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- lucide-react icons

## Local development

Requirements: Node.js 20.19 or later and npm.

```sh
npm ci
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run typecheck` | Type-check with `tsc --noEmit` (alias: `npm run lint`) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run clean` | Remove `dist/` |

## Project structure

```
public/
  images/portfolio/          Graphics and logo work
  images/branded-items/      Apparel and merchandise photography
  portfolio/                 Downloadable PDF portfolio
  robots.txt, sitemap.xml    Crawler files
  og-preview.png             1200x630 social preview image
  _redirects                 Netlify single-page-app route fallback
src/
  components/DesignerPortfolio.tsx   Active site (pages, filters, project dialog)
  data/                              Portfolio data and typed helpers
  index.css                          Tailwind entry and global styles
index.html                           Metadata, fonts, favicon and social tags
```

## Deployment

The static build in `dist/` can be hosted anywhere that serves a single-page app.

- **Netlify** — `public/_redirects` sends portfolio routes to `index.html`, so direct visits and page refreshes work. Use `npm run build` as the build command and `dist` as the publish directory.
- **Vercel** — `vercel.json` provides the same SPA rewrite plus security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) and long-lived caching for `public/images` and `public/portfolio`. Use `npm run build` as the build command and `dist` as the output directory.
