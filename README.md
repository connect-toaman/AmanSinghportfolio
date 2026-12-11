# Aman Kumar Singh — Immersive 3D Developer Portfolio

A frontend-only, interactive 3D developer portfolio built with React, TypeScript, Vite, Three.js, React Three Fiber, GSAP ScrollTrigger, Lenis, and Tailwind CSS.

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

## Build & Type-Check

```bash
npm run lint
npm run build
npm run preview
```

## Vercel Deployment

The repository includes [vercel.json](./vercel.json) with SPA fallback rewrites (`/(.*) -> /index.html`) and immutable cache headers for `/assets/(.*)`.

1. Push the repository to GitHub, GitLab, or Bitbucket (or use the Vercel CLI).
2. Import the project in Vercel:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
3. Deploy. No environment variables or backend services are required.

## Architecture

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the complete folder structure, routing plan, data flow, and asset checklist.
