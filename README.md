# Aditya Kumar — The Ultimate Birthday Surprise Experience

A cinematic, interactive digital birthday gift crafted exclusively for **Aditya Kumar** (27 December) by **Suraj Kumar**. Designed with midnight-black, deep-navy, royal-purple, and champagne-gold aesthetics, smooth scroll storytelling, interactive celebrations, and original ambient music.

## Live Website

- **GitHub Pages (Public):** `https://surajthemartin001.github.io/aditya-kumar-birthday-surprise/`

## Birthday Experience Features

1. **Scene 01 — The Mysterious Introduction:** Drifting starfield, glowing ambient aura, atmospheric typography, and a cinematic **"Discover Your Surprise"** transition with star-warp boost.
2. **Scene 02 — The Special Reveal:** Letter-by-letter champagne-gold lighting reveal of **ADITYA KUMAR**.
3. **Scene 03 — The Birthday Celebration:** Handcrafted tiered 3D-depth birthday cake with 5 glowing animated candles, metallic floating balloons, interactive candle blow-out animation, wispy smoke puffs, golden confetti burst, and wish reveal (with **Relight Candles** support).
4. **Scene 04 — A Little Message For You:** Calm, scroll-triggered editorial storytelling sequence.
5. **Scene 05 — The Wishes:** Four glassmorphism wish cards with pointer-tracked 3D tilt hover and subtle champagne cursor lighting.
6. **Scene 06 — The Grand Surprise:** Full-screen celebratory stage featuring an optimized 60fps HTML5 Canvas golden fireworks engine, floating balloons, and a **"Launch Fireworks Salute"** trigger.
7. **Scene 07 — Personal Message From Suraj:** Tactile digital letter card with wax-seal monogram crest, heartfelt message from **Suraj Kumar**, animated handwritten script signature, and **Replay Experience** button.
8. **Optional Ambient Music:** Muted-by-default Web Audio API ambient celesta & warm pad synthesizer — zero copyrighted audio assets, zero forced autoplay, and graceful fallback when audio is unavailable.

## Technologies Used

- **React 19** + **TypeScript**
- **Vite** (configured with `base: '/aditya-kumar-birthday-surprise/'` for GitHub Pages)
- **Tailwind CSS v4**
- **Framer Motion** (scroll-triggered choreography, `MotionConfig` reduced-motion support)
- **Lucide Icons**
- **HTML5 Canvas** (Starfield, Fireworks, Confetti) & **Web Audio API** (Ambient Melody & Chimes)

## Project Structure

```text
aditya-kumar-birthday-surprise/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── .nojekyll                  # Disable Jekyll processing
│   └── favicon.svg                # Bespoke gold star favicon
├── src/
│   ├── components/
│   │   ├── ConfettiBurst.tsx
│   │   ├── FireworksCanvas.tsx
│   │   ├── LuxuryBalloons.tsx
│   │   ├── MusicControl.tsx
│   │   ├── ProgressRail.tsx
│   │   ├── Scene01Intro.tsx
│   │   ├── Scene02Reveal.tsx
│   │   ├── Scene03Celebration.tsx
│   │   ├── Scene04Message.tsx
│   │   ├── Scene05Wishes.tsx
│   │   ├── Scene06GrandSurprise.tsx
│   │   ├── Scene07Letter.tsx
│   │   └── StarfieldCanvas.tsx
│   ├── utils/
│   │   └── musicEngine.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

This repository automatically builds and deploys to **GitHub Pages** via `.github/workflows/deploy.yml` whenever commits are pushed to the `main` branch.

## Credits

Made with best wishes for **Aditya Kumar** by **Suraj Kumar** — 27 December.
