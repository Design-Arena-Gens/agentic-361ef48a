# Agentic Launch Architect

A single-click agent that assembles a monetisation-ready launch kit for any digital product. Drop in a few inputs and it instantly produces landing page copy, pricing architecture, launch timeline, email + social assets, upsells, checkout flow, and a paste-ready HTML page that can deploy to Vercel or any site builder.

## Getting Started

Install dependencies and start the dev server:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to use the agent as you iterate on product inputs.

## What the agent generates

- Conversion-tuned hero messaging & proof points
- Value stack and pricing anchors (including fast-action bonus)
- Prebuilt payment links to drop into your checkout
- Launch runway with high-impact touchpoints
- Plug-and-send email + native social posts
- Conversion infrastructure checklist with success metrics
- Guarantee, FAQ, and upsell plays
- Paste-ready landing page HTML for instant deployment

## Tech stack

- Next.js App Router (TypeScript)
- Tailwind (via the new `@tailwindcss/postcss` pipeline)
- Lightweight client-side generation logic (no server runtime required)

## Deploy

The project is optimised for Vercel. Build and deploy with:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-361ef48a
```
