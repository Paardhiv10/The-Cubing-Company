# The Cubing Company — React

A React (Vite) port of the static site. Same markup, styling, cube scroll-in
animation, theme toggle, and mobile menu — just componentized.

## Prerequisites

Node.js 18+ (includes npm). Install from https://nodejs.org if you don't have it
(`node -v` should print a version).

## Run

```bash
cd tcc-website
npm install     # first time only
npm run dev     # start the dev server (prints a http://localhost:5173 URL)
```

## Build for production

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build
```

## Structure

```
tcc-website/
├── index.html            # Vite entry (fonts + #root)
├── public/images/        # all image assets (served at /images/...)
└── src/
    ├── main.jsx           # React entry
    ├── App.jsx            # page composition
    ├── styles.css         # the full stylesheet (unchanged design)
    ├── components/        # Navbar, Hero, FeatureStrip, Tools, About, CtaBand, Footer
    ├── hooks/             # useTheme, useCubesOnScroll, useReveals
    └── data/tools.js      # tool cards + hero cube config
```

Icons use `lucide-react` (the original used the lucide CDN).
