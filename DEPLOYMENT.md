# Komal Auntie — Setup, SEO & Cloudflare Pages Deployment Guide

This is a static React + Vite application ready to push to **GitHub** and deploy on **Cloudflare Pages**.

## Included Configuration
- **All 10 Adsterra ad units** are integrated:
  - `Popunder (33039236)` & `Social Bar (33039238)` in `index.html`.
  - `Native Banner (33039237)`, `Smartlink (33039239)`, `468×60 (33039240)`, `300×250 (33039241)`, `160×600 (33039242)`, `320×50 (33039243)`, `728×90 (33039244)`, and `160×300 (33039245)` in `src/config/siteConfig.ts`.
  - Side-rail units (`160×600` & `160×300`) appear cleanly on wide desktops (`>= 1400px`) with zero overlap on laptops or mobile screens.
- **WhatsApp Groups Directory** with exact invite URLs and cover images in `src/config/siteConfig.ts` (`whatsappGroups`). To activate `Online Earnings`, `Finance`, or `Poetry` groups, add entries to that array with their matching `category`.
- **Komal Auntie Photos** configured from your direct URLs in `initialGalleryPhotos` inside `src/config/siteConfig.ts`. Photo upload buttons have been removed.
- **SEO & European 18+ Compliance**: OpenGraph/Twitter tags, `rating: adult`, JSON-LD (`WebSite`, `CollectionPage`/`ItemList`, `FAQPage`), `public/robots.txt`, `public/sitemap.xml`, dynamic canonical URLs, and a persistent 18+ age verification prompt.

## Update Sitemap Domain After Deployment
Once your Cloudflare Pages domain is live (e.g. `https://komalauntie.pages.dev`), replace the relative `/` paths in `public/sitemap.xml` and `public/robots.txt` with your full `https://` domain URL.

## Push to GitHub & Deploy on Cloudflare Pages
1. Push this repository to your GitHub account.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, pick your repository.
3. Set:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**. Every push to GitHub redeploys automatically.
