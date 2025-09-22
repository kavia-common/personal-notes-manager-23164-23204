# Ocean Notes – Personal Notes Manager (Next.js)

A modern personal notes manager web app built with Next.js and styled with the Ocean Professional theme (blue primary with amber accents). It features:
- Top navigation with branding
- Two-panel layout: notes list (left) and editor/details (right)
- Create, edit, search, and delete notes
- Local storage persistence (no backend required)

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Tech

- Next.js App Router
- TypeScript
- Tailwind CSS (v4) utilities
- LocalStorage for persistence

## Notes

All data is stored locally in your browser (localStorage). Clearing site data will remove notes.

## Project Scripts

- `npm run dev` – Start dev server
- `npm run build` – Build for production
- `npm start` – Run production build
- `npm run lint` – Lint

## Styling

The Ocean Professional theme is defined in `src/app/globals.css` using CSS variables for colors and simple utility classes.
