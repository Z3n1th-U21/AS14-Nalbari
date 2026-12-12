# AS14 Nalbari Wear — Landing Page

Vite + React landing page for **AS14 Nalbari Wear**, Chowk Bazar, Nalbari, Assam.
Smooth scrolling by [Lenis](https://github.com/darkroomengineering/lenis), parallax and pinned scroll by GSAP ScrollTrigger.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Edit content

Everything store-specific is in `src/data/site.js`: address, phone numbers, WhatsApp number,
categories, products, and the **Instagram / Facebook links (currently `#` placeholders)**.

Product photos live in `src/assets/img/`. To regenerate them from new raw photos, edit the list in
`scripts/optimize-images.mjs` and run `npm run images -- <folder-with-photos>`.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this folder to its `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

`vite.config.js` uses `base: './'`, so the site works at `https://<user>.github.io/<repo>/` with any repo name.
