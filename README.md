# Deepsea Construction Services

Marketing website for Deepsea Construction Services — an independent offshore client-representation and construction-management consultancy.

## Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) (shadcn-style structure)
- [Three.js](https://threejs.org/) for the animated hero
- [React Router](https://reactrouter.com/) for routing

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/
    ui/            # shared UI primitives (incl. glsl-hills WebGL hero)
    site/          # page sections (Hero, Services, Sectors, TrackRecord, …)
  data/content.ts  # all site copy — edit content here
  pages/           # Home and Equipment routes
```

## Editing content

All copy (services, sectors, track record, equipment, contact details) lives in
`src/data/content.ts`. Fields marked `FILL_IN` are placeholders — replace contact
details, and confirm the C-Tecnics distributor wording, before publishing.
