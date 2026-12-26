# Auréle Clinic Website System

A mobile-first, reusable website foundation for skin and aesthetic clinics.

The first demo business is **Auréle**. Its content, imagery and contact details are fictional and exist to demonstrate the system.

## Technology

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Static export for Cloudflare Pages

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create a production build with:

```bash
npm run build
```

The static site is exported to `out/`.

## Current functionality

- Responsive navigation with a mobile menu
- Light and dark theme switcher
- Reusable button variants
- Reusable treatment, specialist and article cards
- Homepage sections with reveal animations
- Treatment listing and generated treatment detail pages
- About, specialists, results, journal, contact and booking pages
- Front-end booking/enquiry form validation through native required fields
- Reduced-motion preference support

## Demo limitations

The booking form currently demonstrates the interaction and success state only. It does **not** send or store submissions yet. The production integration is intentionally deferred until a client delivery workflow is selected.

The journal currently uses local demo content in `src/config/content.ts`. Sanity CMS integration is not connected yet.

All business details, staff names, testimonials and treatment descriptions are illustrative. Replace them with client-approved information before a commercial launch. Results imagery is placeholder photography, not patient before-and-after evidence.

## Where to make changes

| What to change | File or folder |
|---|---|
| Clinic name, contact details, navigation | `src/config/site.ts` |
| Treatments, specialists, articles, testimonials | `src/config/content.ts` |
| Shared buttons and section headings | `src/components/ui/` |
| Header, footer, theme | `src/components/layout/` |
| Homepage sections | `src/components/sections/` |
| Homepage section order and visibility | `src/config/sections.tsx` |
| Booking and enquiry form | `src/components/forms/booking-form.tsx` |
| Theme tokens and responsive styling | `src/styles/globals.css` |
| Page routes | `src/app/` |

## Deployment

The project uses Next.js static export (`output: "export"`) and is intended for Cloudflare Pages.

1. Push the repository to GitHub.
2. Create a Cloudflare Pages project connected to the repository.
3. Set the build command to `npm run build`.
4. Set the build output directory to `out`.
5. Add the client's domain in Cloudflare Pages.

No server runtime is required for the current demo. Future CMS and form integrations must remain compatible with the static deployment model or use an external endpoint.

## Design system notes

Theme values are defined as semantic CSS custom properties in `src/styles/globals.css`:

- `--background`
- `--foreground`
- `--muted`
- `--surface`
- `--surface-strong`
- `--primary`
- `--primary-contrast`
- `--accent`
- `--border`

Components should use these semantic tokens instead of hardcoded theme colours. This keeps the light and dark themes consistent and makes client rebranding easier.

## Repository workflow

Recommended branch naming:

- `feature/design-system`
- `feature/homepage-refinement`
- `feature/cms-integration`
- `fix/mobile-navigation`

Keep components small, named clearly and documented when behaviour is not obvious.
