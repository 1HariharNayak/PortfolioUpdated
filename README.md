# Harihar Nayak — React Portfolio (Aurora / Bento Edition)

A plain **React.js (Vite)** portfolio — no Next.js, no Tailwind. Styled entirely with **CSS Modules** using a trending 2026 aesthetic: animated aurora gradient mesh, glassmorphism, bento-grid layout, cursor-spotlight cards, and magnetic buttons.

## Tech stack

- React 18 + Vite (fast dev server, instant HMR)
- Plain CSS Modules (scoped, collision-free — no utility framework)
- Framer Motion (scroll reveals, spring physics, layout animations)
- React Icons
- EmailJS (contact form, no backend needed)

## Design language

- **Aurora mesh background** — three blurred, slowly-morphing gradient blobs (violet → fuchsia → cyan) behind a faint dot grid
- **Bento grid hero** — an asymmetric grid of glass cards (core stack, stats, quick facts) instead of a single hero image
- **Spotlight cards** — every card has a soft radial glow that follows your cursor (see `src/components/SpotlightCard.jsx`)
- **Magnetic buttons** — buttons subtly follow the cursor on hover via spring physics (see `src/components/MagneticButton.jsx`)
- **Infinite marquee** — scrolling tech-stack ticker under the hero

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

## Project structure

```
src/
  main.jsx             → app entry point
  App.jsx              → assembles all sections
  index.css            → global design tokens (colors, fonts, glass utility)
  data/content.js       → ALL portfolio text lives here — edit this file to update content
  components/
    AuroraBackground.jsx/.module.css   → animated background
    SpotlightCard.jsx/.module.css      → cursor-glow card wrapper
    MagneticButton.jsx/.module.css     → magnetic hover button
    Marquee.jsx/.module.css            → infinite scroll ticker
    Reveal.jsx                          → scroll-in animation wrapper
    Navbar / Hero / About / Skills / Experience / Projects / Contact / Footer
  hooks/
    useTypingEffect.js   → hero role-rotation typing animation
    useCounter.js        → animated stat counters
  lib/emailjs.js          → EmailJS wrapper
```

## Editing your content

Everything — name, summary, skills, experience, projects, education — lives in **`src/data/content.js`**. Edit that file; every section updates automatically. You will not need to touch component files for routine content changes.

To swap your resume, replace `public/resume/Harihar_Nayak_Resume.pdf` with your file (same filename), or update `personal.resumeUrl` in `content.js`.

## Contact form setup (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com/) and set up an email service.
2. Create a template with variables `from_name`, `from_email`, `message`.
3. Copy `.env.example` to `.env.local` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
   ```
4. Restart `npm run dev`. Until configured, the form shows a clear error instead of failing silently.

## Building for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Accessibility & performance

- Visible focus rings on every interactive element
- `prefers-reduced-motion` disables all decorative animation
- Skip-to-content link for keyboard users
- Semantic headings, labeled form fields, `aria-expanded` on the projects accordion
- Google Fonts preconnected in `index.html` for faster first paint
- Vite's production build automatically code-splits and minifies

## Deployment

See `DEPLOYMENT.md` — works on Vercel, Netlify, or GitHub Pages since this builds to static files in `/dist`.
