# Oloyede Micheal — Portfolio

An editorial, motion-led portfolio for **Oloyede Micheal**, Product Designer and AI Product Engineer. Includes a 60-second Recruiter Mode, a grounded portfolio assistant, interactive project reconstructions and a Think / Design / Build workbench.

Built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion for React, Lenis and Geist + Instrument Serif. The experience is intentionally custom: Liquid Glass navigation, a sub-two-second opening sequence, editorial case studies, The Lab, an interactive résumé viewer and a keyboard-native command menu.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run build       # production build
npm run start       # serve the production build
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, selected work, practice, The Lab, about, experience, contact |
| `/work` | Filterable archive of every case study |
| `/work/[slug]` | Editorial case study with sticky TOC, reading progress, galleries and lightboxes |
| `/lab` | Experiments, prototypes and products in progress, with honest status labels |
| `/resume` | Custom résumé viewer with page navigation, zoom and download |
| `/recruiter` | 60-second recruiter summary with verified work, achievements and CV |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO and PWA metadata |

The old `/projects` routes redirect to `/work`.

## Content source

The attached 2026 CV (`Oloyede_Micheal_Master_CV_2026 (2).pdf`) is copied to `public/Oloyede_Micheal_CV_2026.pdf` and is the source of truth for roles, dates, education, skills and achievements. Case-study copy comes from the existing portfolio content and the CV. No testimonials, metrics, clients or outcomes were invented.

Client names that are not in the CV (for example, specific banks behind the HR and corporate-banking deployments) are intentionally kept generic. The Hideout Barber URL currently serves a different deployment, so that case study uses a brand cover rather than a product screenshot and states this in the page.

## Assets

- `public/profile.jpg` — portrait
- `public/Oloyede_Micheal_CV_2026.pdf` — downloadable CV
- `public/resume-pages/` — pre-rendered CV pages for the custom viewer
- `public/case-images/` — authentic product screenshots from the existing portfolio
- `public/shots/` — live website screenshots, Lab screenshots and the Hideout brand cover
- `public/og.png` — social sharing image
- `scripts/make-assets.mjs` — regenerates the Hideout brand cover and OG image

Live project screenshots were captured from the supplied URLs where accessible. Recovera and WhatsApp AI Agent screenshots come from their existing local prototypes.

## New interaction layer

- **Recruiter Mode** — a global modal (and `/recruiter` page) with a 60-second snapshot, three strongest verified projects, achievements, CV actions and contact details.
- **Ask my portfolio** — a deterministic assistant that answers only from `lib/assistant.ts`, the CV, case studies and Lab status. It says when no verified answer exists.
- **Interactive project demos** — miniature approval, lending and ITSM interactions embedded in three case studies.
- **Practice workbench** — an interactive Think / Design / Build stage on the homepage.
- **Shared-element route transitions** — project cards morph into the case-study cover before revealing the page.
- **Enhanced galleries** — perspective tilt, lightbox thumbnails, keyboard navigation and touch swipe.

## Design system

- CSS custom properties for colour, glass, spacing and motion
- Geist Sans / Geist Mono via `geist`
- Instrument Serif italic via `next/font/local`
- Warm bone + ink palette with a vermilion accent
- Reusable primitives in `components/ui/`: `Action`, `Magnetic`, `Reveal`, `Tilt`, `ImageReveal`, `ProjectIndex`, `TransitionLink`, `StatusPill`, `Marquee`
- Providers in `components/providers/`: theme (animated view transition), Lenis smooth scroll, UI state (command menu, toast, route transition)

## Accessibility & performance

- Reduced-motion support across the intro, scroll provider, cursor, reveals, tilt and route transitions
- Keyboard-native command menu with focus trapping and visible focus styles
- Semantic headings, skip link, descriptive alt text and aria labels
- Touch-specific cursor disabled; mobile-specific navigation and layouts
- Optimised `next/image` usage with explicit aspect ratios, lazy loading and eager hero images
- Static generation for all marketing and case-study routes

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production origin, then deploy to Vercel. The default is `https://oloyede-portfolio.vercel.app`.

```bash
cp .env.example .env.local
```
