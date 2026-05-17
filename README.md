# Grounded — Specialty Coffee Website

A premium café website built with React + Tailwind CSS, inspired by Third Wave Coffee culture.

## Stack
- **React 18** — UI components
- **Tailwind CSS 3** — Utility-first styling
- **Vite** — Development server & build tool
- **Google Fonts** — Playfair Display, Lora, Jost

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx       — Fixed nav with scroll effect
        ├── Hero.jsx         — Full-screen hero with background image
        ├── Story.jsx        — Brand story & stats
        ├── Menu.jsx         — Tabbed menu (Espresso, Milk Drinks, Pour Over, Specials)
        ├── Roastery.jsx     — Roasting process & origins
        ├── Gallery.jsx      — Mosaic photo grid
        ├── Locations.jsx    — 4 café locations with photos
        ├── Journal.jsx      — Blog/editorial teasers
        ├── Newsletter.jsx   — Email signup section
        └── Footer.jsx       — Links, contact, legal
```

## Images
All images are sourced from **Unsplash** (real photography, not AI-generated).
Each coffee menu item uses a carefully matched photo that accurately represents the drink.

## Design
- **Palette**: Warm cream, espresso browns, sage accents
- **Fonts**: Playfair Display (headings), Lora (body), Jost (labels/UI)
- **Aesthetic**: Classic, cosy, editorial — premium third-wave café feel
