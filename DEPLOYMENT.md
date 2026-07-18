# Deployment Guide

This is a static Vite build (`/dist`), so it deploys anywhere that serves static files.

## Vercel

1. Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new).
2. Vercel auto-detects Vite. Build command: `npm run build`. Output directory: `dist`.
3. Add the three `VITE_EMAILJS_*` environment variables under Settings → Environment Variables.
4. Deploy.

## Netlify

1. Push to GitHub, import the repo at [app.netlify.com](https://app.netlify.com/).
2. Build command: `npm run build`. Publish directory: `dist`.
3. Add the `VITE_EMAILJS_*` env vars under Site settings → Environment variables.
4. Deploy.

## GitHub Pages

```bash
npm run build
npm install -g gh-pages
npx gh-pages -d dist
```

Then enable GitHub Pages in the repo settings, pointing at the `gh-pages` branch. Note: if deploying to a subpath (e.g. `username.github.io/repo-name`), add `base: '/repo-name/'` to `vite.config.js`.

## Pre-launch checklist

- [ ] Replace `public/resume/Harihar_Nayak_Resume.pdf` with your latest resume
- [ ] Add a real `public/og-image.png` (1200×630) for social previews and update the `og:image` path in `index.html`
- [ ] Set the three `VITE_EMAILJS_*` environment variables on your host
- [ ] Run `npm run build` locally once to confirm a clean production build
- [ ] Test the contact form end-to-end after deploying
