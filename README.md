# Funngro Website Revamp

A responsive, accessible, SEO-ready two-page website redesign for **Funngro**—a platform connecting students and young Teenlancers (ages 14–25) with real-world project opportunities.

## Routes

- **`/` (Home):** Introduces Funngro's value proposition, verified platform details, project categories, student benefits, journey preview, and featured FAQs.
- **`/how-it-works` (How It Works):** Explains the 5-step Teenlancer journey, filterable project categories with clearly labelled illustrative examples, skills developed, safety & guardian guidance, full FAQ, and verified official registration/app links.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** with semantic CSS design tokens
- **Lucide React** icons
- **Motion (`motion/react`)** with `prefers-reduced-motion` support

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run lint
```

## SEO & Deployment

- Route-specific `<title>`, `<meta name="description">`, Open Graph, Twitter cards, and canonical URLs managed on route transitions.
- Includes `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg`, and `vercel.json` SPA rewrites so direct navigation and refresh on `/how-it-works` resolve cleanly.
