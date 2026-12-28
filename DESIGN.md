# hossainkhan.com design guidelines

## Visual direction

Hossain’s portfolio should feel like a personal introduction backed by engineering work. The illustrated portrait and soft green glow provide a warm first impression. The name, role, specialties, and “Say Hello!” action quickly establish who Hossain is and how to reach him. Use short, first-person copy and concrete examples to make the work approachable.

Keep the default page easy to scan. Lead with featured projects, outcomes, and useful links. Let visitors open supporting details in place so the page can hold a substantial body of work without requiring everyone to scroll through it.

## Color and depth

Use the shared custom properties in [the stylesheet](assets/css/styles.css). The site opens in dark mode on a first visit and remembers the visitor’s selection across both pages.

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page canvas | `--page` | `#F4F7F7` | `#14181B` |
| Section surface | `--surface` | `#FFFFFF` | `#1C2125` |
| Raised card surface | `--raised` | `#FFFFFF` | `#24292F` |
| Neutral tag background | `--subtle` | `#F2F5F7` | `#303840` |
| Main text | `--text` | `#253847` | `#F0F4F6` |
| Supporting text | `--muted` | `#52616E` | `#BECBD5` |
| Links, selection, primary actions | `--accent` | `#176940` | `#85DFAA` |
| Accent hover | `--accent-hover` | `#115333` | `#AEEFC8` |
| Text on a filled accent | `--on-accent` | `#FFFFFF` | `#102A20` |
| Tinted quotes, tags, secondary actions | `--tint` | `#EAF7EF` | `#203E32` |
| Section borders and dividers | `--line` | `#DCE4E7` | `#394249` |
| Outlined control borders | `--control` | `#768980` | `#85988E` |

The light palette pairs white surfaces with forest green. The dark palette uses layered charcoal and mint green. Use thin borders and soft, diffuse shadows for depth. Reserve the strongest glow for the portrait and use a lighter glow on Agentic Engineering cards during interaction. The focus outline uses the accent through `--focus`.

## Typography and shape

- Use **Montserrat 700** for headings. The name and section titles use slightly tighter spacing. Use **Lato** for body copy and controls, with a base size of `1rem` and line height of `1.6`.
- Use `.section-inner` and `.heading` for top-level content panels. The shared panels use gently rounded 16px corners and responsive spacing of 16–28px at the default root font size. Project cards use 14px corners.
- Use `.btn-cta-primary` with `.btn` for a leading action such as email or Google Play. Use `.btn-cta-secondary` for companion destinations such as GitHub or a product site. Keep action labels specific and use icons to supplement the text.
- Treat technology tags as labels. Use the tinted or neutral tag styles and preserve wrapping on narrow screens.

## Layout and content patterns

- **Shared header.** Keep the portrait, identity, social links, theme switch, and email action consistent between the [homepage](index.html) and [testimonials page](testimonials.html). Allow the header to wrap and stack on smaller screens.
- **Homepage navigation.** Keep the section bar sticky and preserve the existing fragment IDs. It expands into a horizontal bar at 768px. The content and sidebar become an eight-column and four-column split at 992px. Below that, the sidebar follows the main content.
- **Latest Projects.** Give each featured app a linked banner, short summary, useful highlights, and visible store and secondary links. Keep supporting features in a native disclosure. More Projects uses a separate horizontal strip to conserve page height. Keep horizontal overflow inside the strip and make titles and links visible for touch and keyboard users.
- **Agentic Engineering Projects.** Preserve the compact featured view of two cards on narrow screens and four from 768px. Use a short description, an engineering detail, a few technology tags, and links that name their destinations. Filters and expansion provide access to the full collection.
- **Open source and experience.** Start with four open-source entries and disclose the rest. Distinguish third-party contributions. Group career entries by employer while keeping each role and date distinct. Show recent outcomes up front and use independent disclosures for the supporting history.
- **Sidebar and recommendations.** Use the sidebar for contact links, expertise, recommendations, credentials, languages, writing, and personal and community details. Keep quotes readable with a tinted surface, accent rule, and clear attribution.

## Interaction and review

- Use native links for navigation and `details` / `summary` for disclosures so the content stays reachable without JavaScript. Keep keyboard focus visible and preserve room for the sticky bar above fragment targets.
- Use short transitions for feedback. Shared transitions use `--speed` (160ms). Portfolio and sidebar disclosures expand and collapse in 220ms where supported. Honor reduced-motion preferences.
- Keep images proportionate and reserve their layout space with dimensions or an aspect ratio. Preserve loading priority for prominent imagery and lazy loading farther down the page.
- When changing the design, review both themes and both pages on narrow and wide screens. Check keyboard operation, zoom, focus visibility, and wrapping around the 768px and 992px breakpoints. Run the validation commands in [AGENTS.md](AGENTS.md).

Update this guide alongside intentional changes to the palette, layout, or shared components. The stylesheet and page markup hold the exact implementation.
