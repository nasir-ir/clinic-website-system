# Website redesign direction

## Creative direction

**Modern editorial care** — understated, warm and confident, with a clear clinical point of view. The visual language should feel like a considered skincare brand, not a generic medical template.

The selected direction combines quiet luxury with restrained editorial composition. Distinction comes from proportion, typography, photography and page rhythm rather than decorative effects.

## Taste Skill methodology

This redesign follows the public Taste Skill 2.6 guidance:

- State the offer and next action clearly in the opening.
- Give each image a clear job and avoid repeating the same photograph on a page.
- Use plain, useful copy and keep the main message readable at phone widths.
- Build different section compositions instead of repeating card grids.
- Recompose for mobile rather than simply shrinking desktop layouts.
- Respect reduced-motion preferences and test the main action.

Reference: https://github.com/Leonxlnx/taste-skill

## Initial visual system

- Display type: Manrope
- Interface and body type: DM Sans
- Light surfaces: warm mineral paper and soft stone
- Main ink: deep warm charcoal
- Accent: muted clay / oxblood
- Dark surfaces: charcoal-brown with warm light text
- Buttons: compact, high-contrast and direct
- Photography: natural light, real spaces and close, considered crops

## Reusable architecture

The brand identity remains in `src/config/site.ts`. Homepage sections consume the existing content collections in `src/config/content.ts`. The visual layer lives in `src/styles/redesign.css`, separate from the original stylesheet so the redesign can be iterated without losing the first version.

The client-specific brand, content, imagery and contact details must remain configuration data. Avoid hardcoding the Auréle identity into shared components.

## Quality checks still required

The Taste Skill browser review requires a local running site and Chrome/Chromium. The GitHub-connected editing environment cannot run the repository's local Next.js server, so the 1440px, 1024px, 768px and 390px visual review remains pending a local pull and test.
