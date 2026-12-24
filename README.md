# POPFIZZ® — Playful Creative Studio Landing Page

A bold, sticker-covered landing page for **POPFIZZ**, a fictional creative studio that makes brands pop and sites fizz. Chunky type, loud colour blocks, real studio photography, rotating stickers, a scrolling marquee and springy hover states — built with **React + Vite + Tailwind CSS**.

![Project mockup](mockup.png)

`mockup.png` is a portfolio-ready presentation image composed from real headless-Chromium screenshots of the built site (desktop browser frame + phone frame) showing the actual photography.

## Features

- Fixed pill navigation with a working mobile burger menu
- Oversized hero with outlined/pill-highlighted type, floating stickers, animated blob/ring/squiggle shapes, a tilted real-photo strip and count-up stats
- Infinite marquee (pauses on hover)
- Services grid — 4 colour-coded cards with hover lift and icon wiggle
- Selected-work grid with **working category filters** (Branding / Web / Motion / Packaging) and real photographic project tiles with sticker labels
- 4-step process section with tilted cards
- Testimonial slider with portrait photos, arrows, dots and auto-advance
- CTA section with front-end email validation and success message
- **Animation:** bouncy hero entrance (overshoot easing), wiggling stickers, morphing/spinning blob, pointer-parallax hero shapes, photo pop-in, marquee, staggered scroll reveals, card-pop filter motion — all disabled under `prefers-reduced-motion`
- **Fully responsive** — verified with zero horizontal overflow at 360 / 390 / 768 / 1280 / 1440 px, with usable mobile nav, filters, slider and form
- Works offline once built: all 13 photos are local files in `public/images/` (no hotlinks), with a CSS gradient fallback behind every photo; no webfonts are loaded
- Footer credit: **Powered by MNX**, linking to the author's LinkedIn

## Tech stack

- **React 18** — component-based UI (`src/components/`: Header, Hero, Work, Voices, Sections, CtaFooter, Counter)
- **Vite 6** — dev server and production build (`vite.config.js`, `base: "./"` so the build works from any sub-path)
- **Tailwind CSS 3** — utility classes plus a custom theme (POPFIZZ colours, chunky type, pop shadows) in `tailwind.config.js`, wired through PostCSS (`postcss.config.js`); the signature sticker/blob/marquee keyframe animation lives in `src/index.css`
- Content (services, projects, testimonials, stats, photo paths) is data-driven from `src/data.js`

## How to run

```bash
npm install
npm run dev      # local development server
```

## How to build

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Photography

13 real photos downloaded from [Unsplash](https://unsplash.com) (free to use under the Unsplash License) and bundled locally in `public/images/`:

| File | Subject | Source |
| --- | --- | --- |
| `public/images/hero-team.jpg` | Creative team planning with sticky notes (photo by Jason Goodman) | https://images.unsplash.com/photo-1552664730-d307ca884978 |
| `public/images/hero-branding.jpg` | Brand colour swatches and design work on a studio desk | https://images.unsplash.com/photo-1561070791-2526d30994b5 |
| `public/images/hero-shoot.jpg` | Photo studio set with lights and white backdrop | https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea |
| `public/images/hero-product.jpg` | Headphones on a bright yellow background | https://images.unsplash.com/photo-1505740420928-5e560c06d30e |
| `public/images/work-noodle-club.jpg` | Bowl of ramen with egg and chopsticks | https://images.unsplash.com/photo-1569718212165-3a8278d5f624 |
| `public/images/work-orbit.jpg` | Analytics dashboard with colourful charts | https://images.unsplash.com/photo-1551288049-bebda4e38f71 |
| `public/images/work-bounce.jpg` | Festival crowd under confetti and stage lights | https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3 |
| `public/images/work-fizz-pop.jpg` | Tall glasses of strawberry fizzy drinks | https://images.unsplash.com/photo-1497534446932-c925b458314e |
| `public/images/work-plant-parent.jpg` | Succulent in a mint-green pot | https://images.unsplash.com/photo-1485955900006-10f4d324d411 |
| `public/images/work-kite-co.jpg` | Travel flat-lay with map, camera and backpack | https://images.unsplash.com/photo-1488646953014-85cb44e25828 |
| `public/images/voice-salma.jpg` | Testimonial portrait — laughing woman in red | https://images.unsplash.com/photo-1494790108377-be9c29b29330 |
| `public/images/voice-omar.jpg` | Testimonial portrait — smiling man | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d |
| `public/images/voice-lina.jpg` | Testimonial portrait — woman in a striped shirt | https://images.unsplash.com/photo-1544005313-94ddf0286df2 |

The people, products and places pictured are stock photography illustrating a fictional studio — they are not the fictional clients, team members or projects named on the page, and the testimonial quotes are invented concept copy, not statements by the people pictured.

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by [Blabb Studio](http://blabb.studio/)** — specifically its playful creative-studio energy: bold colour, chunky typography and joyful motion. It is **not affiliated with Blabb Studio** in any way. The brand name (POPFIZZ), all copy, project names and testimonials are original and fictional; nothing was copied from the reference. Built by **Mohamed Nasser** to practise React component architecture, Tailwind theming, playful layout systems, marquee/slider/filter mechanics, CSS animation and responsive design.
