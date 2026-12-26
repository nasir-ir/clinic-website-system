# Component and page map

## Global shell

| Component | Responsibility | Client-configurable data |
|---|---|---|
| `Header` | Announcement, desktop navigation, mobile menu | Logo, announcement, navigation, CTA |
| `Footer` | Closing CTA, links and contact details | Contact details, social links, footer CTA |
| `ThemeProvider` | Stores and applies light/dark preference | Theme tokens |
| `ThemeToggle` | Switches between themes | Visibility and default theme |

## Shared UI

| Component | Variations / behaviour |
|---|---|
| `Button` | Primary, secondary, outline, text; small, medium, large; optional arrow |
| `SectionHeading` | Left or centred alignment; optional eyebrow and description |
| `Reveal` | Viewport reveal with configurable delay |
| `TreatmentCard` | Treatment data, image, category, title and link |
| `SpecialistCard` | Practitioner portrait, role and focus |
| `ArticleCard` | Journal image, category, title, excerpt and reading time |

## Page map

### Home `/`

1. Hero
2. Intro / brand point of view
3. Featured treatments
4. Philosophy feature
5. Why choose us
6. Specialists preview
7. Testimonial
8. Journal preview
9. Closing CTA

### About `/about/`

1. Split introduction hero
2. Philosophy and values
3. Full-width image feature
4. Closing CTA

### Treatments `/treatments/`

1. Centred introduction
2. Treatment catalogue grid

### Treatment detail `/treatments/[slug]/`

1. Treatment hero and facts
2. Description and consultation CTA

### Specialists `/specialists/`

1. Centred introduction
2. Specialist card grid

### Results `/results/`

1. Introduction
2. Consent and context note
3. Gallery grid (placeholder photography in this demo)

### Journal `/journal/`

1. Centred introduction
2. Article grid

### Article `/journal/[slug]/`

1. Article title, metadata and excerpt
2. Cover image
3. Article body
4. Medical information disclaimer

### Contact `/contact/`

1. Contact hero and contact details
2. Enquiry form

### Booking `/booking/`

1. Booking introduction
2. Booking request form

## Homepage section configuration

`src/config/sections.tsx` contains the homepage section order and visibility flags. Each entry has an `id` and an `enabled` value. Reorder the entries to change the page sequence, or set `enabled: false` to hide a section. The registry maps each ID to its section component.

## Dynamic data groups

The current example data lives in `src/config/`.

| Data group | Current location | Planned client input |
|---|---|---|
| Brand and contact | `site.ts` | Clinic name, logo, address, phone, email, socials |
| Treatments | `content.ts` | Name, category, copy, image, duration, slug |
| Specialists | `content.ts` | Name, role, focus, portrait, biography |
| Articles | `content.ts` | Title, slug, category, date, cover, body |
| Testimonials | `content.ts` | Approved quote, display name and context |

## Adaptability rules

- **Business data:** update through a central configuration source.
- **Content collections:** render cards and detail pages from data records.
- **Optional sections:** should be controlled by section configuration when the skeleton is generalised.
- **Visual variations:** each section should expose a small, explicit variant prop rather than duplicate the whole page.
- **Theme:** semantic CSS custom properties control colour; components should not hardcode theme colours.
- **Responsive behaviour:** mobile layout is the baseline; desktop uses a deliberate expanded composition.

## Next implementation steps

1. Replace local article data with a Sanity content adapter.
2. Add a client configuration schema and section visibility/order controls.
3. Connect booking and enquiry form submissions to the selected external endpoint.
4. Add form loading, success and error states for real submissions.
5. Add image and content fallback rules for incomplete client intake data.
