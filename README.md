# Shiv Pratap — Portfolio

Personal portfolio of Shiv Pratap, Backend Software Engineer.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Three.js / React Three Fiber / Drei · GSAP · Framer Motion · Lenis

## Scripts

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint
```

## Structure

```
src/
├── styles/       # global CSS, Tailwind @theme tokens
├── data/         # typed content (profile, projects, experience, skills)
├── components/   # ui/, layout/, motion/, canvas/ (3D)
├── sections/     # page sections (Hero, About, Skills, ...)
├── hooks/
└── lib/          # helpers (cn, gsap setup)
```

Imports use the `@/` alias for `src/`.
