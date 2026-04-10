# Terrie Loft – Pigeon Breeding & Sales Website

A production-ready marketing and catalog website for Terrie Loft, an elite pigeon breeding loft.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript 5
- Tailwind CSS 4
- PWA-ready

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Environment Variables

Copy `.env.local.example` to `.env.local` and set:

```
ADMIN_SECRET=your-secret-here
```

## Adjusting Bird Data

Edit `lib/data/birds.ts` to add, remove, or update birds. The data model is defined in `lib/types.ts`.

## Admin Area

Visit `/admin` and enter your `ADMIN_SECRET` to manage birds.

## Build & Deploy

```bash
npm run build
npm start
```

Deployable to Vercel with zero configuration.

## PWA

The app includes a web app manifest and basic service worker for PWA installability.
