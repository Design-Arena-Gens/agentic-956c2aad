## LuxeTime — Curated Luxury Watches

A single-page showcase for investment-grade and limited-edition watches. Built with Next.js 14, the App Router, and Tailwind CSS for deploys on Vercel.

### Local Development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

### Production Checks

- `npm run lint`
- `npm run build`

### Tech Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Vercel deployment ready

### Structure

- `src/app/page.tsx` — main landing page
- `src/app/layout.tsx` — metadata, global fonts
- `src/app/globals.css` — Tailwind setup and base theme

### Deployment

Ensure production checks pass, then deploy with Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-956c2aad
```
