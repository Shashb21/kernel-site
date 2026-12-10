# Kernel design system

## Brand overview

Kernel makes high-protein granola from ten whole ingredients: oats, nuts, seeds, raw honey and real vanilla. The first product is Daily Blend Granola, 350g, currently in pre-launch (coming soon, waitlist only). The audience is people who train, hike, run and start early, and who read the back of the box. The store should feel like an outdoor brand that happens to make food: calm, technical and honest, with real appetite in the food photography.

## Design thesis

Fuel spec meets trailhead: a quiet, technical canvas where the food and the outdoors do the talking.

Influences, mixed deliberately: Arc'teryx and The North Face for restraint, landscape and spec-sheet clarity; David Protein for blunt, oversized numbers; Puresport for confident lifestyle photography.

## Colors

All colors live in the theme's color schemes (`config/settings_data.json`). Components use the scheme tokens (`--color-foreground`, `--color-primary`, button tokens), never raw hex.

| Name | Value | Role |
| --- | --- | --- |
| Ink | `#1F1F1D` | Primary text, dark grounds, primary buttons on light |
| Olive | `#3E4A34` | Brand accent, links, highlight grounds |
| Sand | `#E2DCD3` | Warm ground, accent on dark grounds |
| Mist | `#F5F5F3` | Default page ground, text on dark |
| White | `#FFFFFF` | Cards, popovers |

| Scheme | Ground | Use |
| --- | --- | --- |
| `scheme-1` | Mist | Default page, product page |
| `scheme-2` | Sand | Alternating sections, food stories |
| `scheme-3` | Olive | Closing calls to action, sale/coming-soon badges |
| `scheme-4` | Ink | Numbers band, footer, sold-out badges |
| `scheme-5` | White | Product cards, popovers, quick add |
| `scheme-6` | Transparent, mist text | Over dark photography (hero, manifesto band) |
| `scheme-7` | Transparent, ink text | Over light photography |

Adjacent sections never share a ground. Text contrast is at least 4.5:1 in every scheme.

## Typography

| Role | Family | Setting |
| --- | --- | --- |
| Display (h1–h3, big numbers) | Instrument Serif 400 | `type_heading_font`, tight leading, tight tracking, sentence case |
| Subheading (h4–h5) | Neue Haas Unica 500 | `type_subheading_font` |
| Body | Neue Haas Unica 400, 16px | `type_body_font` |
| Accent (h6 labels, buttons, badges, prices while coming soon) | IBM Plex Mono 400, uppercase, loose tracking | `type_accent_font` |

Scale: h1 88, h2 56, h3 40, h4 20, h5 16, h6 12 (mono caps). Big stat numbers use custom text at 9.5rem in the display serif. No italics, no bold display weights: hierarchy comes from size, color and the serif/mono contrast. Serif falls back to serif, mono to monospace.

## Spacing and composition

- Page width: `wide`. Sections pad 96px top and bottom (100 for full-bleed calls to action).
- Gaps: 64px between columns, 20–24px inside content stacks, 8–12px inside cards.
- Corners: square images and cards (0). Buttons, inputs and pills fully rounded, echoing the arc mark.
- No drop shadows. Separation comes from grounds, 1px hairlines at 20% opacity and dividers.
- Photography is full-bleed or large: hero full screen, manifesto band large, lifestyle cards portrait 4:5.

## Components

- **Primary button**: pill, mono uppercase label, ink on light grounds, sand on olive and ink grounds, hover shifts to olive or mist.
- **Secondary button**: pill outline in the text color, fills on hover.
- **Spec grid**: 2×2 bordered grid of serif values over mono labels (Protein, Fibre, Ingredients, Additives).
- **Ingredient ledger**: rows of subheading name and mono benefit separated by hairline dividers.
- **Product card**: white card, square image, "Coming soon" badge on olive while the product is tagged `coming-soon`.
- **Waitlist form**: pill input with a primary pill button. On the product page it replaces the buy buttons while the product carries the `coming-soon` tag, and tags signups `waitlist` plus the product handle.
- **Header**: transparent over the homepage hero with the off-white logo, solid mist elsewhere with the black logo; mono uppercase nav.
- **Footer**: ink ground, off-white logo, one menu, waitlist signup.

## Dos and don'ts

- Do let photography and the product carry the page; use the contour pattern and arc mark sparingly as texture.
- Do keep copy short, factual and checkable against the ingredient list.
- Do keep every headline, image and link as its own editable block.
- Don't publish nutrition figures until the final spec sheet is confirmed.
- Don't add eyebrow labels unless they carry real information (status, time of day, size).
- Don't use italics, gradients on buttons or decorative shapes.
- Don't show a price or buy button while the product is coming soon: the `coming-soon` tag controls both.

## Motion philosophy

Quiet and physical. Buttons compress slightly on press (scale 0.97, 120ms, `cubic-bezier(0.16, 1, 0.3, 1)`); imagery zooms subtly on card hover. Nothing animates for visitors who prefer reduced motion.
