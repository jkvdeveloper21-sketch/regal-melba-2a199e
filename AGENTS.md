# Udayalaxmi AC Convention Hall Website

## Architecture

This is a TanStack Start marketing site deployed on Netlify. The main experience is a single responsive page with section-based navigation and a Netlify-powered event inquiry form.

## Key Directories

- `src/routes/` contains file-based TanStack Router pages. `index.tsx` is the public landing page and `__root.tsx` owns global metadata.
- `src/styles.css` contains the complete visual system, responsive layouts, motion, and form styling.
- `public/` contains static assets and `__forms.html`, the build-time registration form required by Netlify Forms.
- `.netlify/` contains agent and platform-generated context files.

## Conventions

- Use TypeScript and React function components.
- Keep the public experience accessible, responsive, and keyboard friendly.
- Use the existing CSS custom properties for brand colors and typography.
- Prefer semantic HTML and descriptive image alternative text.
- Keep venue claims general unless verified business details are provided.
- Any fields added to the React inquiry form must also be added to `public/__forms.html` with exactly matching names.

## Design Decisions

- The visual direction combines deep maroon, antique gold, and ivory to communicate traditional celebration with contemporary polish.
- The site avoids publishing unverified addresses, phone numbers, capacities, pricing, or amenities.
- Gallery photography currently uses curated remote image URLs and can be replaced with the venue's own photography without changing the layout.

## Local Development

Use `pnpm dev` for local UI development. Netlify form submissions should be verified on a deployed preview because the platform handles form processing.
