# Udayalaxmi AC Convention Hall

A refined, responsive website for Udayalaxmi AC Convention Hall. It presents the venue, highlights suitable event types and amenities, showcases an editorial gallery, and gives prospective customers a clear way to submit booking inquiries.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Tailwind CSS 4 with a custom global design system
- Lucide React icons
- Netlify Forms for event inquiries
- Netlify deployment integration

## Run Locally

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

The app uses the development port configured by the starter. Netlify form handling becomes active on deployed previews and production deployments.

## Content Updates

The primary page content lives in `src/routes/index.tsx`, while all styling is in `src/styles.css`. Replace the remote gallery image URLs with original venue photography when it becomes available. Add verified business contact details only after confirming them with the venue owner.
