# Portfolio — Chukwuka Nwachukwu

Light, editorial developer portfolio. Next.js 14 (App Router) + TypeScript +
Tailwind CSS + Framer Motion. Design follows a serif/cream/dark-contact
reference: numbered section headings, a stat grid in the hero, and a
numbered project list that links straight to each live site.

## Stack

- Next.js 14, App Router, TypeScript
- Tailwind CSS + `tailwindcss-animate`
- Framer Motion for entrance animation (fade/slide only — no decorative
  hover glow or gradients)
- Playfair Display (serif, headings) + Inter (sans, body) via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. An internet connection is needed the first time
you build/dev, since the fonts load from Google Fonts.

## Structure

```
app/
  layout.tsx        Root layout, fonts (Playfair Display + Inter), metadata
  page.tsx           Assembles Nav + all sections
  globals.css        Tailwind base, .section-heading / .section-dark utilities
components/
  Nav.tsx            Sticky top bar with serif wordmark + section links
  ProjectCard.tsx    Numbered row, links straight to project.live if set
sections/
  Hero.tsx           Name, pitch, CTA buttons, decorative circles, stat grid
  About.tsx           Numbered heading + bio + meta info list
  Skills.tsx          Three-column bordered tag groups
  Projects.tsx        Numbered project list
  Contact.tsx         Dark inverted section — link cards + meta list
  Footer.tsx
data/
  projects.ts         Real project data: category, title, tags, status, `live` URL
lib/
  utils.ts            cn() classnames helper + useReducedMotionSafe hook
```

## Placeholders you need to fill in

A few fields couldn't be filled in with real information and are marked
clearly in the code — search for them before deploying:

- **`sections/About.tsx`** — `meta` array: GitHub and LinkedIn handles are
  placeholders (`github.com/yourusername`, etc). Location is set to the
  generic `"Nigeria"` — narrow it down if you want.
- **`sections/Contact.tsx`** — `links` array: replace the placeholder email,
  LinkedIn, and GitHub URLs with your real ones.
- **`data/projects.ts`** — `live` is intentionally left unset for all three
  projects since none are deployed yet. Add the URL once a project actually
  ships, and the project row will start linking to it automatically —
  until then it shows its `status` instead of a dead link.

## Design notes

- No project thumbnails — the reference layout this is based on uses a
  clean numbered list instead of image cards. The old placeholder SVGs are
  still in `public/projects/` if you want to add thumbnails back later.
- Palette matches your actual product design systems: Paper `#FFFBEB`,
  Navy `#0F172A`, Amber `#D97706` — not a generic template palette.
- Contact section fully inverts to dark rather than fading — same "hard
  transition, no gradient" rule used throughout.

## Deploy

```bash
npm run build
npm start
```

Deploys as-is on Vercel, Netlify, or any Node host that supports Next.js 14.
