# Clinic Website System

A reusable, mobile-first website foundation for skin and aesthetic clinics.
The first demonstration business is **Auréle**. All business details,
staff profiles, testimonials, treatment copy and imagery are fictional
placeholders for design and development purposes.

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 3
- Framer Motion
- Lucide React
- Static export for Cloudflare Pages

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Run the production build with:

```bash
npm run build
```

The static export is written to `out/`.

## Included in v1

- Responsive, mobile-first site layout and navigation
- Light and dark theme switcher
- Reusable buttons, cards, headings and reveal animations
- Configurable clinic information and demo content
- Homepage with modular sections
- About, treatments, treatment detail, specialists, results, journal,
  article detail, contact and booking pages
- Basic client-side booking form validation and demo success state
- Component map and client delivery checklist

## Project map

```text
src/
  app/                 Next.js routes and page compositions
  components/
    forms/             Booking and enquiry forms
    layout/            Header, footer, shell and theme controls
    sections/          Reusable homepage sections and hero
    ui/                Shared buttons, cards and primitives
  config/              Clinic identity, demo content and section map
  lib/                 Shared utilities
  styles/              Global design tokens and responsive styles
docs/
  COMPONENT-MAP.md     Component responsibilities and adaptation points
  DELIVERY-CHECKLIST.md
                       Future client launch and handover checklist
```

## Where to customise

| Requirement | Location |
|---|---|
| Clinic name, contact details and navigation | `src/config/site.ts` |
| Treatments, specialists, articles and reviews | `src/config/content.ts` |
| Homepage section order and visibility | `src/config/sections.tsx` |
| Shared UI components | `src/components/ui/` |
| Header, footer and theme controls | `src/components/layout/` |
| Homepage modules | `src/components/sections/` |
| Booking form | `src/components/forms/booking-form.tsx` |
| Theme variables and responsive design | `src/styles/globals.css` |
| Routes and page layouts | `src/app/` |

## Current integration status

The booking form is a front-end demonstration. It validates required fields
and displays a success state, but does not yet send or store submissions.
The journal uses local demo content; a Sanity CMS project is not connected.
Google Sheets, Apps Script and email notifications are also not connected.
These integrations are intentionally deferred until the visual skeleton
and client delivery workflow are approved.

Do not use this demo as a live clinic website without replacing the sample
content, verifying claims, obtaining consent for real patient imagery and
connecting production form handling. Avoid collecting sensitive medical
information through the demonstration form.

## Cloudflare Pages deployment

The project is configured for Next.js static export. Connect this repository
to Cloudflare Pages and use:

- Build command: `npm run build`
- Build output directory: `out`

A static export does not provide Next.js server routes or server actions.
Future forms and CMS features must use an external service or endpoint that
is compatible with this deployment model.

## Development conventions

- Keep components focused and readable.
- Use clear names, normal indentation and multi-line functions.
- Prefer semantic CSS variables over hard-coded theme colours.
- Keep business-specific content in configuration files where practical.
- Respect reduced-motion preferences.
- Use feature branches for substantial changes.

## License

All rights reserved unless a separate license is added.
