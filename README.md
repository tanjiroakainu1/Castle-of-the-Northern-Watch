# Castle of the Northern Watch

A winter siege scene built with **Three.js**, **React**, and **TypeScript**.

**Developer:** Raminder Jangao

## Features

- Medieval castle in a blizzard with adaptive snow particles and storm clouds
- Shambling zombie patrolling outside the south gate
- Wall guards and castle inhabitants tracking the undead threat
- Adaptive performance — auto-tunes quality for mobile, low-end devices, and FPS dips
- Fully responsive layout with touch controls and safe-area support

## Getting started

```bash
npm install
npm run dev
```

## Deploy to Vercel

This project includes a `vercel.json` configured for Vite static deployment.

1. Push the repo to GitHub
2. Import the project at [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — build command `npm run build`, output `dist`
4. Deploy

Or use the CLI:

```bash
npm i -g vercel
vercel
```

## Controls

| Device | Action |
|--------|--------|
| Desktop | Drag to orbit · Scroll to zoom · Right-click to pan |
| Mobile / Touch | One finger drag to orbit · Pinch to zoom |

## Performance

Quality tiers (`high` / `medium` / `low`) are chosen automatically based on screen size, CPU cores, and device memory. The scene further adapts at runtime via `PerformanceMonitor` if FPS drops.
