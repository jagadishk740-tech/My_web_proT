# K Jagadish — Portfolio

Standalone Vite + React + TypeScript + Tailwind CSS v4 portfolio site.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm install
npm run build
```

Output is written to `dist/` (contains `index.html` and the `assets/` folder).

## Deploy to Vercel

This project is ready to deploy as-is:

1. Push this folder to a GitHub repo (or import directly from a local folder with the Vercel CLI).
2. In Vercel, create a new project from the repo.
3. Framework preset: **Vite** (or "Other").
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy.

A `vercel.json` is included with the build command, output directory, and an SPA
rewrite rule (`/* -> /index.html`) so client-side routing/scroll anchors work on
refresh and direct links.

## Tech stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Framer Motion (animations)
- next-themes (dark/light mode)
- lucide-react + react-icons (icons)
