# Agentic Digital Product Seller

This repository hosts the **Agentic Launch Architect**, a web agent that assembles everything you need to monetise a digital product in a single click.

The production-ready Next.js app lives in `web/` and is deployed at **https://agentic-361ef48a.vercel.app**.

## Structure

```
.
├── web/         # Next.js app (App Router + Tailwind)
├── README.md    # You are here
└── src/         # (empty) placeholder for future extensions
```

## Dev setup

```bash
cd web
npm install
npm run dev
```

## Production build

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-361ef48a
```

After deploy, verify DNS propagation with:

```bash
curl https://agentic-361ef48a.vercel.app
```

## Highlights

- Interactive product blueprint form with instant sales kit generation
- Conversion-optimised messaging, pricing ladder, and launch runway
- Downloadable Markdown playbook + copy-to-clipboard landing page HTML
- Pure client-side agent logic for zero-latency UX

*This README was automatically generated and can be customized to better fit your project's specific needs.*
